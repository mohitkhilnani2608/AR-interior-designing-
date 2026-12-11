import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Compass, Sofa, Bookmark, FolderOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { designRepository } from '../services/designRepository';
import { FURNITURE_CATALOG } from '../data/furniture';
import { INSPIRATIONS, ROOM_CATEGORIES } from '../data/inspirations';
import DesignCard from '../components/DesignCard';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../context/ToastContext';

export default function Dashboard() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    user,
    designs,
    savedInspirationIds,
    saveDesign,
    deleteDesign,
    toggleSavedInspiration,
  } = useApp();

  const [newName, setNewName] = useState('');
  const [newRoomType, setNewRoomType] = useState('Modern Living Room');
  const [newWidth, setNewWidth] = useState('5.2');
  const [newDepth, setNewDepth] = useState('4.2');
  const [formErrors, setFormErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);

  const savedInspirations = INSPIRATIONS.filter((i) => savedInspirationIds.includes(i.id));

  const handleCreateProject = (e) => {
    e.preventDefault();
    const errors = {};
    const w = Number(newWidth);
    const d = Number(newDepth);

    if (!newName.trim()) errors.name = 'Enter a project name.';
    if (Number.isNaN(w) || w < 2.8 || w > 10) errors.width = 'Width must be 2.8–10.0 m.';
    if (Number.isNaN(d) || d < 2.8 || d > 10) errors.depth = 'Depth must be 2.8–10.0 m.';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const blank = designRepository.createBlankDesign({
      name: newName.trim(),
      roomType: newRoomType,
      width: Number(w.toFixed(1)),
      depth: Number(d.toFixed(1)),
    });
    const saved = saveDesign(blank);
    setNewName('');
    setFormErrors({});
    navigate(`/studio?project=${saved.id}`);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteDesign(deleteTarget.id, deleteTarget.name);
    setDeleteTarget(null);
  };

  return (
    <div className="section">
      <div className="wrap">
        {/* Welcome Header */}
        <div className="section-head" style={{ marginBottom: 36 }}>
          <div className="section-head__copy">
            <span className="t-label">Design Workspace</span>
            <h1 className="t-h2" style={{ marginTop: 6 }}>
              {user ? `Welcome back, ${user.name}` : 'Your Interior Design Studio'}
            </h1>
            <p className="t-lead">
              Manage room projects, launch the 3D editor, or revisit saved furniture collections.
            </p>
          </div>
          <div className="btn-row">
            <Link to="/explore" className="btn btn--secondary">
              <Compass size={16} />
              <span>Explore Inspirations</span>
            </Link>
            <Link to="/furniture" className="btn btn--secondary">
              <Sofa size={16} />
              <span>Furniture Catalogue</span>
            </Link>
          </div>
        </div>

        {/* Workspace Summary Strip */}
        <div
          className="grid-3"
          style={{ marginBottom: 44 }}
        >
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--hairline)',
              borderRadius: 'var(--r-lg)',
              padding: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div className="t-label">Saved Projects</div>
              <div className="t-h2 tabular" style={{ marginTop: 4 }}>
                {designs.length}
              </div>
            </div>
            <FolderOpen size={24} color="var(--accent)" />
          </div>

          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--hairline)',
              borderRadius: 'var(--r-lg)',
              padding: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div className="t-label">Saved Inspirations</div>
              <div className="t-h2 tabular" style={{ marginTop: 4 }}>
                {savedInspirations.length}
              </div>
            </div>
            <Bookmark size={24} color="var(--gold)" />
          </div>

          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--hairline)',
              borderRadius: 'var(--r-lg)',
              padding: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div className="t-label">Furniture Collection</div>
              <div className="t-h2 tabular" style={{ marginTop: 4 }}>
                {FURNITURE_CATALOG.length} SKUs
              </div>
            </div>
            <Sofa size={24} color="var(--wood)" />
          </div>
        </div>

        {/* Start a New Project */}
        <section
          aria-labelledby="new-project-heading"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--hairline)',
            borderRadius: 'var(--r-lg)',
            padding: 'var(--s-6)',
            marginBottom: 56,
          }}
        >
          <h2 id="new-project-heading" className="t-h3" style={{ marginBottom: 6 }}>
            Start a new room project
          </h2>
          <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-muted)', marginBottom: 20 }}>
            Set initial room dimensions in meters and open directly in the 3D Design Studio.
          </p>

          <form
            onSubmit={handleCreateProject}
            noValidate
            className="new-project-form"
          >
            <div className="field">
              <label htmlFor="dash-proj-name" className="field__label">
                Project Name
              </label>
              <input
                id="dash-proj-name"
                type="text"
                className="input"
                placeholder="e.g. Oakwood Apartment Living"
                value={newName}
                onChange={(e) => {
                  setNewName(e.target.value);
                  setFormErrors((p) => ({ ...p, name: undefined }));
                }}
              />
              {formErrors.name && <span className="field__error">{formErrors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="dash-room-type" className="field__label">
                Room Type
              </label>
              <select
                id="dash-room-type"
                className="select"
                value={newRoomType}
                onChange={(e) => setNewRoomType(e.target.value)}
              >
                {ROOM_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="dash-width" className="field__label">
                Width (m)
              </label>
              <input
                id="dash-width"
                type="number"
                step="0.2"
                className="input font-mono"
                value={newWidth}
                onChange={(e) => {
                  setNewWidth(e.target.value);
                  setFormErrors((p) => ({ ...p, width: undefined }));
                }}
              />
              {formErrors.width && <span className="field__error">{formErrors.width}</span>}
            </div>

            <div className="field">
              <label htmlFor="dash-depth" className="field__label">
                Depth (m)
              </label>
              <input
                id="dash-depth"
                type="number"
                step="0.2"
                className="input font-mono"
                value={newDepth}
                onChange={(e) => {
                  setNewDepth(e.target.value);
                  setFormErrors((p) => ({ ...p, depth: undefined }));
                }}
              />
              {formErrors.depth && <span className="field__error">{formErrors.depth}</span>}
            </div>

            <button type="submit" className="btn btn--primary" style={{ height: 42 }}>
              <Plus size={16} />
              <span>Create &amp; Open</span>
            </button>
          </form>
        </section>

        {/* Recent & Saved Designs */}
        <section style={{ marginBottom: 56 }}>
          <div className="section-head" style={{ marginBottom: 24 }}>
            <div className="section-head__copy">
              <h2 className="t-h2" style={{ fontSize: '2rem' }}>
                Recent &amp; Saved Designs
              </h2>
            </div>
            <Link to="/saved" className="btn btn--ghost btn--sm">
              Manage All Saved
            </Link>
          </div>

          {designs.length > 0 ? (
            <div className="grid-3">
              {designs.map((proj) => (
                <DesignCard
                  key={proj.id}
                  mode="project"
                  title={proj.name}
                  subtitle={`${proj.room.width.toFixed(1)}×${proj.room.depth.toFixed(1)} m`}
                  category={proj.roomType}
                  image={proj.thumbnail || '/assets/img/photo-f62125506-960.jpg'}
                  updatedAt={proj.updatedAt}
                  itemCount={proj.items?.length || 0}
                  onOpen={() => navigate(`/studio?project=${proj.id}`)}
                  onDelete={() => setDeleteTarget(proj)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3 className="t-h3">No saved projects yet</h3>
              <p className="t-muted" style={{ maxWidth: 420 }}>
                Start a new room project above or open an inspiration template in the 3D studio.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  const created = designRepository.createBlankDesign();
                  saveDesign(created);
                  showToast('Created starter studio room', 'success');
                  navigate(`/studio?project=${created.id}`);
                }}
              >
                Create Starter Room
              </button>
            </div>
          )}
        </section>

        {/* Saved Inspirations */}
        <section>
          <div className="section-head" style={{ marginBottom: 24 }}>
            <div className="section-head__copy">
              <h2 className="t-h2" style={{ fontSize: '2rem' }}>
                Bookmarked Inspirations
              </h2>
            </div>
            <Link to="/explore" className="btn btn--secondary btn--sm">
              Explore More
            </Link>
          </div>

          {savedInspirations.length > 0 ? (
            <div className="grid-3">
              {savedInspirations.map((insp) => (
                <DesignCard
                  key={insp.id}
                  mode="inspiration"
                  title={insp.title}
                  subtitle={`${insp.style} · ${insp.dimensionsLabel}`}
                  category={insp.category}
                  image={insp.image}
                  paletteHex={insp.paletteHex}
                  isSaved
                  onOpen={() => navigate(`/studio?inspiration=${insp.id}`)}
                  onToggleSave={() => toggleSavedInspiration(insp.id, insp.title)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3 className="t-h3">No bookmarked inspirations</h3>
              <p className="t-muted">
                Browse curated rooms and save colour palettes for quick reference.
              </p>
              <Link to="/explore" className="btn btn--secondary">
                Browse Inspirations
              </Link>
            </div>
          )}
        </section>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete room design?"
        message={`This will permanently remove "${deleteTarget?.name || ''}" from your local workspace.`}
        confirmLabel="Delete Design"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
