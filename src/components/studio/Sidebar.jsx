import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { FURNITURE_CATALOG } from '../../data/furniture';
import { INSPIRATIONS } from '../../data/inspirations';
import { WALL_FINISHES, FLOOR_FINISHES } from '../../data/materials';
import { formatCurrency } from '../../utils/spatialValidation';

const STUDIO_CATEGORIES = [
  { id: 'rooms', label: 'Rooms' },
  { id: 'all', label: 'Furniture' },
  { id: 'sofas', label: 'Sofas' },
  { id: 'beds', label: 'Beds' },
  { id: 'tables', label: 'Tables' },
  { id: 'chairs', label: 'Chairs' },
  { id: 'lighting', label: 'Lighting' },
  { id: 'storage', label: 'Storage' },
  { id: 'decorations', label: 'Decorations' },
  { id: 'materials', label: 'Materials' },
];

export default function Sidebar({
  activeTab,
  onSelectTab,
  room,
  onUpdateRoom,
  onAddItem,
  onApplyTemplate,
}) {
  const [query, setQuery] = useState('');

  const filteredItems = FURNITURE_CATALOG.filter((item) => {
    const matchesCat =
      activeTab === 'all' || activeTab === 'rooms' || activeTab === 'materials'
        ? true
        : item.category === activeTab;
    const matchesQuery =
      !query.trim() ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.material.toLowerCase().includes(query.toLowerCase()) ||
      item.style.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <aside className="studio-panel" aria-label="Studio Library">
      <div
        style={{
          padding: '12px 14px',
          borderBottom: '1px solid var(--hairline)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 6,
        }}
      >
        {STUDIO_CATEGORIES.map((cat) => {
          const active = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectTab(cat.id)}
              style={{
                padding: '5px 10px',
                borderRadius: 'var(--r-sm)',
                border: `1px solid ${active ? 'var(--accent)' : 'var(--hairline)'}`,
                backgroundColor: active ? 'var(--accent)' : 'var(--bg-card)',
                color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                fontSize: '0.75rem',
                fontWeight: 600,
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="studio-panel__scroll">
        {activeTab === 'rooms' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <h3 className="t-label">Room Templates</h3>
              <p style={{ fontSize: '0.8125rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                Load a complete architectural room preset into the 3D canvas.
              </p>
            </div>

            {INSPIRATIONS.map((insp) => (
              <div
                key={insp.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--hairline)',
                  borderRadius: 'var(--r-md)',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={insp.image}
                  alt={insp.title}
                  style={{ width: '100%', height: 112, objectFit: 'cover' }}
                />
                <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                    {insp.category} · <span className="font-mono">{insp.dimensionsLabel}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{insp.title}</div>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => onApplyTemplate(insp)}
                    style={{ marginTop: 4 }}
                  >
                    Load Room Preset
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'materials' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <h3 className="t-label" style={{ marginBottom: 10 }}>
                Wall Paint &amp; Plaster
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {WALL_FINISHES.map((wall) => {
                  const selected = room.wallColor === wall.hex;
                  return (
                    <button
                      key={wall.id}
                      type="button"
                      onClick={() => onUpdateRoom({ wallColor: wall.hex })}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: 8,
                        borderRadius: 'var(--r-sm)',
                        border: `1.5px solid ${selected ? 'var(--accent)' : 'var(--hairline)'}`,
                        background: 'var(--bg-card)',
                        textAlign: 'left',
                      }}
                    >
                      <span
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: '50%',
                          backgroundColor: wall.hex,
                          border: '1px solid rgba(28,30,28,0.2)',
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{wall.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="t-label" style={{ marginBottom: 10 }}>
                Flooring Material
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {FLOOR_FINISHES.map((floor) => {
                  const selected = room.floorFinishId === floor.id;
                  return (
                    <button
                      key={floor.id}
                      type="button"
                      onClick={() => onUpdateRoom({ floorFinishId: floor.id })}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 12px',
                        borderRadius: 'var(--r-sm)',
                        border: `1.5px solid ${selected ? 'var(--accent)' : 'var(--hairline)'}`,
                        background: 'var(--bg-card)',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 4,
                            backgroundColor: floor.hex,
                            border: '1px solid rgba(28,30,28,0.2)',
                          }}
                        />
                        <span style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{floor.name}</span>
                      </span>
                      <span className="t-label" style={{ fontSize: '0.6875rem' }}>
                        {floor.type}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'rooms' && activeTab !== 'materials' && (
          <>
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 11,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--ink-muted)',
                }}
              />
              <input
                type="search"
                className="input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search furniture or material..."
                aria-label="Search studio furniture"
                style={{ paddingLeft: 34, minHeight: 38 }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '68px minmax(0, 1fr)',
                    gap: 10,
                    padding: 10,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--hairline)',
                    borderRadius: 'var(--r-md)',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: 68,
                      height: 68,
                      objectFit: 'cover',
                      borderRadius: 'var(--r-sm)',
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: '0.8125rem',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.name}
                    </div>
                    <div
                      className="font-mono"
                      style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', marginTop: 2 }}
                    >
                      {item.dimensions.width.toFixed(2)}×{item.dimensions.depth.toFixed(2)}m ·{' '}
                      {formatCurrency(item.price)}
                    </div>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => onAddItem(item)}
                      style={{ marginTop: 6, minHeight: 30, padding: '0 10px' }}
                    >
                      <Plus size={13} />
                      <span>Place in Room</span>
                    </button>
                  </div>
                </div>
              ))}

              {filteredItems.length === 0 && (
                <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', padding: '16px 4px' }}>
                  No matching furniture pieces found.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
