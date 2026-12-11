import { Bookmark, Trash2, ArrowUpRight } from 'lucide-react';
import { formatDateShort } from '../utils/spatialValidation';

/**
 * Shared card for both User Projects (Dashboard / Saved) and Curated Inspirations (Explore).
 */
export default function DesignCard({
  mode = 'project',
  title,
  subtitle,
  category,
  image,
  updatedAt,
  itemCount,
  paletteHex,
  isSaved = false,
  onOpen,
  onDelete,
  onToggleSave,
}) {
  return (
    <article className="card card--interactive">
      <div className="card__media">
        <img src={image} alt={title} loading="lazy" decoding="async" />
      </div>

      <div className="card__body">
        <div className="card__meta">
          <span>{category}</span>
          {mode === 'project' && updatedAt ? (
            <span className="tabular">{formatDateShort(updatedAt)}</span>
          ) : (
            <span className="badge badge--accent">{subtitle}</span>
          )}
        </div>

        <h3 className="card__title">{title}</h3>

        {mode === 'project' ? (
          <p className="card__desc">
            {subtitle} · {typeof itemCount === 'number' ? `${itemCount} furniture pieces` : '3D Room'}
          </p>
        ) : (
          <p className="card__desc">{subtitle}</p>
        )}

        {Array.isArray(paletteHex) && paletteHex.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {paletteHex.map((hex) => (
              <span
                key={hex}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  backgroundColor: hex,
                  border: '1px solid rgba(28,30,28,0.2)',
                }}
                title={hex}
              />
            ))}
          </div>
        )}

        <div className="card__footer">
          <button type="button" className="btn btn--primary btn--sm" onClick={onOpen}>
            <span>{mode === 'project' ? 'Open Design' : 'View Design'}</span>
            <ArrowUpRight size={14} />
          </button>

          {mode === 'project' && onDelete && (
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={onDelete}
              aria-label={`Delete ${title}`}
              style={{ color: 'var(--danger)' }}
            >
              <Trash2 size={15} />
              <span>Delete</span>
            </button>
          )}

          {mode === 'inspiration' && onToggleSave && (
            <button
              type="button"
              className={`btn btn--sm ${isSaved ? 'btn--primary' : 'btn--secondary'}`}
              onClick={onToggleSave}
              aria-pressed={isSaved}
            >
              <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
