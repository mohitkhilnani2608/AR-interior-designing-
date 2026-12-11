import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { INSPIRATIONS } from '../data/inspirations';
import DesignCard from '../components/DesignCard';
import ConfirmModal from '../components/ConfirmModal';

export default function SavedDesigns() {
  const navigate = useNavigate();
  const { designs, savedInspirationIds, deleteDesign, toggleSavedInspiration } = useApp();
  const [deleteTarget, setDeleteTarget] = useState(null);

  const savedInspirations = INSPIRATIONS.filter((i) => savedInspirationIds.includes(i.id));

  return (
    <div className="section">
      <div className="wrap">
        <div className="section-head" style={{ marginBottom: 36 }}>
          <div className="section-head__copy">
            <span className="t-label">Personal Library</span>
            <h1 className="t-h2" style={{ marginTop: 6 }}>
              Saved Designs &amp; Collections
            </h1>
            <p className="t-lead">
              Reopen your custom 3D floor layouts or jump back into bookmarked room inspirations.
            </p>
          </div>
          <Link to="/studio" className="btn btn--primary">
            Open 3D Studio
          </Link>
        </div>

        <section style={{ marginBottom: 56 }}>
          <h2 className="t-h3" style={{ marginBottom: 20 }}>
            Custom 3D Projects ({designs.length})
          </h2>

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
              <h3 className="t-h3">No saved 3D projects</h3>
              <p className="t-muted">Create a room in the 3D Design Studio and save it here.</p>
              <Link to="/studio" className="btn btn--primary">
                Launch Studio
              </Link>
            </div>
          )}
        </section>

        <section>
          <h2 className="t-h3" style={{ marginBottom: 20 }}>
            Saved Inspirations ({savedInspirations.length})
          </h2>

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
              <h3 className="t-h3">No saved inspirations</h3>
              <p className="t-muted">Bookmark rooms in Explore Designs to build your moodboard.</p>
              <Link to="/explore" className="btn btn--secondary">
                Explore Designs
              </Link>
            </div>
          )}
        </section>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete saved design?"
        message={`"${deleteTarget?.name || ''}" will be removed from localStorage.`}
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          deleteDesign(deleteTarget.id, deleteTarget.name);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
