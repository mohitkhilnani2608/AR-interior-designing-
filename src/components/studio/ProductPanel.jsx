import { Copy, Trash2, RotateCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { STUDIO_MATERIALS } from '../../data/materials';
import { getFurnitureById } from '../../utils/spatialValidation';
import ColorPicker from './ColorPicker';

export default function ProductPanel({
  project,
  selectedItem,
  validation,
  onUpdateItem,
  onDuplicateItem,
  onDeleteItem,
  onUpdateRoom,
}) {
  const sku = selectedItem ? getFurnitureById(selectedItem.furnitureId) : null;
  const rotationDeg = selectedItem
    ? Math.round((((selectedItem.rotationY || 0) * 180) / Math.PI + 360) % 360)
    : 0;

  return (
    <aside className="studio-panel studio-panel--right" aria-label="Properties Inspector">
      <div
        style={{
          padding: '12px 16px',
          borderBottom: '1px solid var(--hairline)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span className="t-label">Properties &amp; Dimensions</span>
        <span
          className={`badge ${validation.isClear ? 'badge--accent' : 'badge--warn'}`}
          title="Spatial clearance status"
        >
          {validation.isClear ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
          <span>{validation.isClear ? 'Clear' : `${validation.issues.length} Issue`}</span>
        </span>
      </div>

      <div className="studio-panel__scroll">
        {selectedItem && sku ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              style={{
                padding: 12,
                background: 'var(--bg-card)',
                border: '1px solid var(--hairline)',
                borderRadius: 'var(--r-md)',
              }}
            >
              <div className="t-label" style={{ fontSize: '0.7rem' }}>
                Selected Object
              </div>
              <div style={{ fontWeight: 600, fontSize: '1rem', marginTop: 4 }}>{sku.name}</div>
              <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                {(sku.dimensions.width * (selectedItem.scale || 1)).toFixed(2)} m W ×{' '}
                {(sku.dimensions.depth * (selectedItem.scale || 1)).toFixed(2)} m D ×{' '}
                {(sku.dimensions.height * (selectedItem.scale || 1)).toFixed(2)} m H
              </div>
            </div>

            {/* Position Controls */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="field">
                <label htmlFor="prop-pos-x" className="field__label">
                  Position X (m)
                </label>
                <input
                  id="prop-pos-x"
                  type="number"
                  step="0.05"
                  className="input font-mono"
                  value={selectedItem.position[0]}
                  onChange={(e) =>
                    onUpdateItem(selectedItem.instanceId, {
                      position: [Number(e.target.value) || 0, 0, selectedItem.position[2]],
                    })
                  }
                />
              </div>

              <div className="field">
                <label htmlFor="prop-pos-z" className="field__label">
                  Position Z (m)
                </label>
                <input
                  id="prop-pos-z"
                  type="number"
                  step="0.05"
                  className="input font-mono"
                  value={selectedItem.position[2]}
                  onChange={(e) =>
                    onUpdateItem(selectedItem.instanceId, {
                      position: [selectedItem.position[0], 0, Number(e.target.value) || 0],
                    })
                  }
                />
              </div>
            </div>

            {/* Rotation */}
            <div className="field">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label htmlFor="prop-rotation" className="field__label">
                  Rotation ({rotationDeg}°)
                </label>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  style={{ minHeight: 28, padding: '0 8px' }}
                  onClick={() =>
                    onUpdateItem(selectedItem.instanceId, {
                      rotationY: (selectedItem.rotationY || 0) + Math.PI / 2,
                    })
                  }
                >
                  <RotateCw size={13} />
                  <span>+90°</span>
                </button>
              </div>
              <input
                id="prop-rotation"
                type="range"
                min="0"
                max="360"
                step="5"
                value={rotationDeg}
                onChange={(e) =>
                  onUpdateItem(selectedItem.instanceId, {
                    rotationY: (Number(e.target.value) * Math.PI) / 180,
                  })
                }
              />
            </div>

            {/* Uniform Scale / Size */}
            <div className="field">
              <label htmlFor="prop-scale" className="field__label">
                Object Size ({Math.round((selectedItem.scale || 1) * 100)}%)
              </label>
              <input
                id="prop-scale"
                type="range"
                min="0.7"
                max="1.35"
                step="0.05"
                value={selectedItem.scale || 1}
                onChange={(e) =>
                  onUpdateItem(selectedItem.instanceId, { scale: Number(e.target.value) })
                }
              />
            </div>

            {/* Color Picker */}
            <ColorPicker
              label="Object Colour"
              colors={sku.colors}
              selectedHex={selectedItem.color}
              onSelectColor={(hex) => onUpdateItem(selectedItem.instanceId, { color: hex })}
            />

            {/* Material */}
            <div className="field">
              <label htmlFor="prop-material" className="field__label">
                Surface Material
              </label>
              <select
                id="prop-material"
                className="select"
                value={selectedItem.material || sku.materialId}
                onChange={(e) =>
                  onUpdateItem(selectedItem.instanceId, { material: e.target.value })
                }
              >
                {STUDIO_MATERIALS.map((mat) => (
                  <option key={mat.id} value={mat.id}>
                    {mat.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onDuplicateItem(selectedItem.instanceId)}
              >
                <Copy size={14} />
                <span>Duplicate</span>
              </button>
              <button
                type="button"
                className="btn btn--danger btn--sm"
                onClick={() => onDeleteItem(selectedItem.instanceId)}
              >
                <Trash2 size={14} />
                <span>Remove</span>
              </button>
            </div>
          </div>
        ) : (
          <div
            style={{
              padding: 14,
              background: 'var(--bg-surface)',
              border: '1px solid var(--hairline)',
              borderRadius: 'var(--r-md)',
              fontSize: '0.8125rem',
              color: 'var(--ink-secondary)',
            }}
          >
            Click any furniture piece in the 3D room to adjust position, rotation, size, colour, or
            material. Drag directly across the floor to reposition.
          </div>
        )}

        <hr style={{ border: 'none', borderTop: '1px solid var(--hairline)', margin: '4px 0' }} />

        {/* Room Dimensions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h3 className="t-label">Room Dimensions</h3>

          <div className="field">
            <label htmlFor="room-width" className="field__label">
              Width ({project.room.width.toFixed(1)} m)
            </label>
            <input
              id="room-width"
              type="range"
              min="3.2"
              max="8.5"
              step="0.2"
              value={project.room.width}
              onChange={(e) => onUpdateRoom({ width: Number(e.target.value) })}
            />
          </div>

          <div className="field">
            <label htmlFor="room-depth" className="field__label">
              Depth ({project.room.depth.toFixed(1)} m)
            </label>
            <input
              id="room-depth"
              type="range"
              min="3.0"
              max="7.5"
              step="0.2"
              value={project.room.depth}
              onChange={(e) => onUpdateRoom({ depth: Number(e.target.value) })}
            />
          </div>

          <div className="field">
            <label htmlFor="room-height" className="field__label">
              Ceiling Height ({project.room.height.toFixed(2)} m)
            </label>
            <input
              id="room-height"
              type="range"
              min="2.4"
              max="3.8"
              step="0.05"
              value={project.room.height}
              onChange={(e) => onUpdateRoom({ height: Number(e.target.value) })}
            />
          </div>

          <div style={{ display: 'flex', gap: 14, fontSize: '0.8125rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={project.room.showWindow}
                onChange={(e) => onUpdateRoom({ showWindow: e.target.checked })}
              />
              <span>Window</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={project.room.showGrid}
                onChange={(e) => onUpdateRoom({ showGrid: e.target.checked })}
              />
              <span>Scale Grid</span>
            </label>
          </div>
        </div>

        {/* Spatial Validation Summary */}
        <div
          style={{
            padding: 12,
            background: 'var(--bg-card)',
            border: '1px solid var(--hairline)',
            borderRadius: 'var(--r-md)',
            fontSize: '0.8rem',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="t-muted">Floor Area</span>
            <span className="font-mono">{validation.roomArea} m²</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="t-muted">Furniture Occupancy</span>
            <span className="font-mono">{validation.occupancyPercent}%</span>
          </div>
          {validation.issues.length > 0 && (
            <ul style={{ marginTop: 4, color: 'var(--warning)', fontSize: '0.75rem' }}>
              {validation.issues.slice(0, 3).map((iss, idx) => (
                <li key={idx}>• {iss.message}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </aside>
  );
}
