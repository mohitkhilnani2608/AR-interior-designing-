import { useState } from 'react';
import { Plus, Smartphone, Check } from 'lucide-react';
import { formatCurrency } from '../utils/spatialValidation';

export default function FurnitureCard({
  item,
  onAddToRoom,
  onPreviewAR,
  addedRecently = false,
}) {
  const [selectedColor, setSelectedColor] = useState(item.colors[0]);

  return (
    <article className="card card--interactive">
      <div className="card__media">
        <img
          src={item.image}
          alt={`${item.name} in ${item.material}`}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="card__body">
        <div className="card__meta">
          <span>{item.category}</span>
          <span className="badge">{item.style}</span>
        </div>

        <h3 className="card__title">{item.name}</h3>

        <p className="card__desc">
          {item.material} ·{' '}
          <span className="font-mono">
            {item.dimensions.width.toFixed(2)}×{item.dimensions.depth.toFixed(2)}×
            {item.dimensions.height.toFixed(2)} m
          </span>
        </p>

        <div>
          <div className="swatch-row" role="group" aria-label={`Colors for ${item.name}`}>
            {item.colors.map((color) => {
              const isSelected = selectedColor?.hex === color.hex;
              return (
                <button
                  key={color.hex}
                  type="button"
                  className={`swatch${isSelected ? ' is-selected' : ''}`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  aria-label={`Select ${color.name}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedColor(color)}
                />
              );
            })}
            <span className="t-muted" style={{ fontSize: '0.75rem', marginLeft: 4 }}>
              {selectedColor?.name}
            </span>
          </div>
        </div>

        <div className="card__footer">
          <span className="tabular" style={{ fontWeight: 700, fontSize: '1.0625rem' }}>
            {formatCurrency(item.price)}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {onPreviewAR && (
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onPreviewAR(item, selectedColor)}
                title="Open AR preview"
              >
                <Smartphone size={14} />
                <span>AR</span>
              </button>
            )}

            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => onAddToRoom(item, selectedColor)}
            >
              {addedRecently ? <Check size={14} /> : <Plus size={14} />}
              <span>{addedRecently ? 'Added' : 'Add to Room'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
