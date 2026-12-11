import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Camera } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import { useHistory } from '../hooks/useHistory';
import { designRepository } from '../services/designRepository';
import { INSPIRATIONS } from '../data/inspirations';
import {
  clampToRoomBounds,
  createInstanceId,
  getFurnitureById,
  validateRoomLayout,
} from '../utils/spatialValidation';
import Sidebar from '../components/studio/Sidebar';
import RoomCanvas from '../components/studio/RoomCanvas';
import ProductPanel from '../components/studio/ProductPanel';
import RoomControls from '../components/studio/RoomControls';
import ARPreviewModal from '../components/studio/ARPreviewModal';
import ConfirmModal from '../components/ConfirmModal';

function resolveInitialProject(searchParams) {
  let base = null;
  const projectId = searchParams.get('project');
  if (projectId) {
    base = designRepository.getDesign(projectId);
  }

  if (!base) {
    const inspId = searchParams.get('inspiration');
    if (inspId) {
      const insp = INSPIRATIONS.find((i) => i.id === inspId);
      if (insp) base = designRepository.createFromInspiration(insp);
    }
  }

  if (!base) {
    const existing = designRepository.listDesigns();
    base = existing.length > 0 ? existing[0] : designRepository.createFromInspiration(INSPIRATIONS[0]);
  }

  const addId = searchParams.get('add');
  const sku = addId ? getFurnitureById(addId) : null;
  if (sku) {
    const requestedColor = searchParams.get('color');
    const newItem = {
      instanceId: createInstanceId(),
      furnitureId: sku.id,
      position: clampToRoomBounds(
        [0, 0, 0],
        { furnitureId: sku.id, scale: 1, rotationY: 0 },
        base.room
      ),
      rotationY: 0,
      scale: 1,
      color: requestedColor || sku.colors[0].hex,
      material: sku.materialId,
    };
    return {
      project: { ...base, items: [...base.items, newItem] },
      initialSelectedId: newItem.instanceId,
      addedSkuName: sku.name,
    };
  }

  return { project: base, initialSelectedId: null, addedSkuName: null };
}

export default function DesignStudio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { saveDesign } = useApp();
  const { showToast } = useToast();

  const [initialBundle] = useState(() => resolveInitialProject(searchParams));
  const {
    state: project,
    canUndo,
    canRedo,
    set: setProject,
    undo,
    redo,
    resetHistory,
  } = useHistory(initialBundle.project);

  const [sidebarTab, setSidebarTab] = useState('sofas');
  const [selectedId, setSelectedId] = useState(initialBundle.initialSelectedId);
  const [cameraPreset, setCameraPreset] = useState('isometric');
  const [previewMode, setPreviewMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [arOpen, setArOpen] = useState(() => searchParams.get('ar') === '1');
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const shellRef = useRef(null);
  const dragSnapshotRef = useRef(null);

  useEffect(() => {
    if (initialBundle.addedSkuName) {
      showToast(`Added ${initialBundle.addedSkuName} to room`, 'success');
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('add');
      nextParams.delete('color');
      setSearchParams(nextParams, { replace: true });
    }
    // Run once on mount to clean incoming query params
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync fullscreen state
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const selectedItem = useMemo(
    () => project.items.find((it) => it.instanceId === selectedId) || null,
    [project.items, selectedId]
  );

  const validation = useMemo(
    () => validateRoomLayout(project.items, project.room),
    [project.items, project.room]
  );

  const collisionIds = useMemo(() => {
    const set = new Set();
    validation.issues.forEach((iss) => {
      if (iss.itemId) set.add(iss.itemId);
      if (iss.otherId) set.add(iss.otherId);
    });
    return set;
  }, [validation]);

  const handleAddItem = useCallback(
    (sku) => {
      const offset = (project.items.length % 5) * 0.28 - 0.56;
      const candidate = {
        instanceId: createInstanceId(),
        furnitureId: sku.id,
        position: clampToRoomBounds(
          [offset, 0, offset * 0.6],
          { furnitureId: sku.id, scale: 1, rotationY: 0 },
          project.room
        ),
        rotationY: 0,
        scale: 1,
        color: sku.colors[0].hex,
        material: sku.materialId,
      };

      setProject((curr) => ({
        ...curr,
        items: [...curr.items, candidate],
      }));
      setSelectedId(candidate.instanceId);
      showToast(`Placed ${sku.name}`, 'success');
    },
    [project.items.length, project.room, setProject, showToast]
  );

  const handleUpdateItem = useCallback(
    (instanceId, patch) => {
      setProject((curr) => ({
        ...curr,
        items: curr.items.map((item) => {
          if (item.instanceId !== instanceId) return item;
          const merged = { ...item, ...patch };
          merged.position = clampToRoomBounds(merged.position, merged, curr.room);
          return merged;
        }),
      }));
    },
    [setProject]
  );

  const handleMoveItem = useCallback(
    (instanceId, rawPos) => {
      if (!dragSnapshotRef.current) {
        dragSnapshotRef.current = project;
      }
      setProject(
        (curr) => ({
          ...curr,
          items: curr.items.map((item) => {
            if (item.instanceId !== instanceId) return item;
            return {
              ...item,
              position: clampToRoomBounds(rawPos, item, curr.room),
            };
          }),
        }),
        { recordHistory: false }
      );
    },
    [project, setProject]
  );

  const handleCommitDrag = useCallback(() => {
    if (!dragSnapshotRef.current) return;
    const before = dragSnapshotRef.current;
    dragSnapshotRef.current = null;
    const latest = project;
    // Record a clean undo step by restoring before snapshot then applying latest
    resetHistory(before);
    setProject(latest, { recordHistory: true });
  }, [project, resetHistory, setProject]);

  const handleDuplicateItem = useCallback(
    (instanceId) => {
      const target = project.items.find((i) => i.instanceId === instanceId);
      if (!target) return;
      const copy = {
        ...target,
        instanceId: createInstanceId(),
        position: clampToRoomBounds(
          [target.position[0] + 0.45, 0, target.position[2] + 0.45],
          target,
          project.room
        ),
      };
      setProject((curr) => ({ ...curr, items: [...curr.items, copy] }));
      setSelectedId(copy.instanceId);
      showToast('Duplicated furniture piece', 'success');
    },
    [project.items, project.room, setProject, showToast]
  );

  const handleDeleteItem = useCallback(
    (instanceId) => {
      setProject((curr) => ({
        ...curr,
        items: curr.items.filter((i) => i.instanceId !== instanceId),
      }));
      if (selectedId === instanceId) setSelectedId(null);
      showToast('Removed furniture piece', 'warning');
    },
    [selectedId, setProject, showToast]
  );

  const handleUpdateRoom = useCallback(
    (patch) => {
      setProject((curr) => {
        const nextRoom = { ...curr.room, ...patch };
        return {
          ...curr,
          room: nextRoom,
          items: curr.items.map((it) => ({
            ...it,
            position: clampToRoomBounds(it.position, it, nextRoom),
          })),
        };
      });
    },
    [setProject]
  );

  const handleApplyTemplate = useCallback(
    (inspiration) => {
      const templated = designRepository.createFromInspiration(inspiration);
      setProject({
        ...templated,
        id: project.id,
        name: project.name,
      });
      setSelectedId(null);
      showToast(`Loaded "${inspiration.title}" layout`, 'success');
    },
    [project.id, project.name, setProject, showToast]
  );

  const handleResetRoom = () => {
    setProject((curr) => ({
      ...curr,
      items: [],
    }));
    setSelectedId(null);
    setResetConfirmOpen(false);
    showToast('Room furniture cleared', 'warning');
  };

  const handleSave = () => {
    const saved = saveDesign(project);
    setProject(saved, { recordHistory: false });
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await shellRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      showToast('Fullscreen is restricted in this browser window', 'warning');
    }
  };

  const activeArSku = selectedItem ? getFurnitureById(selectedItem.furnitureId) : null;
  const activeArColor = selectedItem ? { hex: selectedItem.color, name: 'Selected Finish' } : null;

  return (
    <div ref={shellRef} className="studio-shell">
      {/* Studio Top Bar */}
      <div className="studio-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
          <Link to="/dashboard" className="btn btn--ghost btn--sm" title="Back to Dashboard">
            <ArrowLeft size={15} />
            <span>Projects</span>
          </Link>

          <input
            type="text"
            aria-label="Project name"
            value={project.name}
            onChange={(e) =>
              setProject((curr) => ({ ...curr, name: e.target.value }), { recordHistory: false })
            }
            style={{
              border: '1px solid transparent',
              background: 'transparent',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.2rem',
              fontWeight: 600,
              padding: '4px 8px',
              borderRadius: 4,
              width: 'clamp(180px, 24vw, 300px)',
              textOverflow: 'ellipsis',
            }}
          />

          <span className="badge">{project.roomType}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <Camera size={15} color="var(--ink-muted)" />
          {[
            { id: 'isometric', label: 'Isometric' },
            { id: 'front', label: 'Front' },
            { id: 'corner', label: 'Corner' },
            { id: 'top', label: 'Top Plan' },
          ].map((cam) => (
            <button
              key={cam.id}
              type="button"
              className={`btn btn--sm ${cameraPreset === cam.id ? 'btn--primary' : 'btn--ghost'}`}
              style={{ minHeight: 30, padding: '0 10px' }}
              onClick={() => setCameraPreset(cam.id)}
            >
              {cam.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main 3-Panel Studio Workspace */}
      <div
        className="studio-workspace"
        style={previewMode ? { gridTemplateColumns: '1fr' } : undefined}
      >
        {!previewMode && (
          <Sidebar
            activeTab={sidebarTab}
            onSelectTab={setSidebarTab}
            room={project.room}
            onUpdateRoom={handleUpdateRoom}
            onAddItem={handleAddItem}
            onApplyTemplate={handleApplyTemplate}
          />
        )}

        <div className="studio-canvas-area">
          <div className="studio-overlay-hud">
            <div className="studio-hud-pill font-mono">
              {project.room.width.toFixed(1)} m × {project.room.depth.toFixed(1)} m ·{' '}
              {project.items.length} items
            </div>
            <div className="studio-hud-pill">
              Drag to orbit · Scroll to zoom · Drag furniture to move
            </div>
          </div>

          <RoomCanvas
            project={project}
            selectedId={selectedId}
            collisionIds={collisionIds}
            cameraPreset={cameraPreset}
            onSelectItem={setSelectedId}
            onMoveItem={handleMoveItem}
            onCommitDrag={handleCommitDrag}
          />
        </div>

        {!previewMode && (
          <ProductPanel
            project={project}
            selectedItem={selectedItem}
            validation={validation}
            onUpdateItem={handleUpdateItem}
            onDuplicateItem={handleDuplicateItem}
            onDeleteItem={handleDeleteItem}
            onUpdateRoom={handleUpdateRoom}
          />
        )}
      </div>

      {/* Bottom Toolbar */}
      <RoomControls
        canUndo={canUndo}
        canRedo={canRedo}
        previewMode={previewMode}
        isFullscreen={isFullscreen}
        onUndo={undo}
        onRedo={redo}
        onReset={() => setResetConfirmOpen(true)}
        onSave={handleSave}
        onTogglePreview={() => setPreviewMode((p) => !p)}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenAR={() => setArOpen(true)}
      />

      {arOpen && (
        <ARPreviewModal
          open
          key={activeArSku?.id || 'studio-ar'}
          initialFurniture={activeArSku}
          initialColor={activeArColor}
          onClose={() => setArOpen(false)}
        />
      )}

      <ConfirmModal
        open={resetConfirmOpen}
        title="Reset room furniture?"
        message="This removes all placed furniture from the current room. You can still Undo immediately after."
        confirmLabel="Clear Furniture"
        danger
        onConfirm={handleResetRoom}
        onCancel={() => setResetConfirmOpen(false)}
      />
    </div>
  );
}
