import { Suspense, lazy, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, RotateCcw } from 'lucide-react';
import {
  FURNITURE_CATALOG,
  FURNITURE_CATEGORIES,
  FURNITURE_STYLES,
} from '../data/furniture';
import FurnitureCard from '../components/FurnitureCard';
import { useToast } from '../context/ToastContext';

const ARPreviewModal = lazy(() => import('../components/studio/ARPreviewModal'));

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-800', label: 'Under $800' },
  { id: '800-2000', label: '$800 – $2,000' },
  { id: 'over-2000', label: '$2,000+' },
];

const COLOR_FAMILIES = [
  { id: 'all', label: 'All Colours' },
  { id: 'neutral', label: 'Ivory & Stone' },
  { id: 'wood', label: 'Natural Timber' },
  { id: 'green', label: 'Forest & Sage' },
  { id: 'dark', label: 'Charcoal & Espresso' },
  { id: 'gold', label: 'Brushed Brass' },
];

export default function Catalogue() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [category, setCategory] = useState('all');
  const [style, setStyle] = useState('All Styles');
  const [priceRange, setPriceRange] = useState('all');
  const [colorFamily, setColorFamily] = useState('all');
  const [query, setQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [arTarget, setArTarget] = useState(null);

  const filtered = useMemo(() => {
    return FURNITURE_CATALOG.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (style !== 'All Styles' && item.style !== style) return false;
      if (priceRange === 'under-800' && item.price >= 800) return false;
      if (priceRange === '800-2000' && (item.price < 800 || item.price > 2000)) return false;
      if (priceRange === 'over-2000' && item.price <= 2000) return false;
      if (colorFamily !== 'all' && !item.colors.some((c) => c.family === colorFamily)) {
        return false;
      }
      const q = query.trim().toLowerCase();
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.material.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, style, priceRange, colorFamily, query]);

  const handleAddToRoom = (item, selectedColor) => {
    setRecentlyAddedId(item.id);
    showToast(`Opening 3D Studio with ${item.name}`, 'success');
    const colorParam = selectedColor?.hex ? `&color=${encodeURIComponent(selectedColor.hex)}` : '';
    navigate(`/studio?add=${item.id}${colorParam}`);
  };

  const resetAll = () => {
    setCategory('all');
    setStyle('All Styles');
    setPriceRange('all');
    setColorFamily('all');
    setQuery('');
  };

  return (
    <div className="section">
      <div className="wrap">
        <div className="section-head" style={{ marginBottom: 32 }}>
          <div className="section-head__copy">
            <span className="t-label">Furniture Catalogue</span>
            <h1 className="t-h2" style={{ marginTop: 6 }}>
              True-to-scale furniture &amp; finishes
            </h1>
            <p className="t-lead">
              Every piece includes real-world dimensions, selectable finishes, and instant
              placement inside the 3D Design Studio or AR preview.
            </p>
          </div>
          <div className="badge badge--accent font-mono">{filtered.length} Items Shown</div>
        </div>

        {/* Search & Filters */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--hairline)',
            borderRadius: 'var(--r-lg)',
            padding: 20,
            marginBottom: 36,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div className="filter-grid-4">
            <div style={{ position: 'relative' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: 12,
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
                placeholder="Search sofa, oak, dining, lamp..."
                aria-label="Search furniture catalogue"
                style={{ paddingLeft: 38 }}
              />
            </div>

            <select
              className="select"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              aria-label="Filter by price"
            >
              {PRICE_RANGES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>

            <select
              className="select"
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              aria-label="Filter by style"
            >
              {FURNITURE_STYLES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              className="select"
              value={colorFamily}
              onChange={(e) => setColorFamily(e.target.value)}
              aria-label="Filter by colour"
            >
              {COLOR_FAMILIES.map((cf) => (
                <option key={cf.id} value={cf.id}>
                  {cf.label}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {FURNITURE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`btn btn--sm ${category === cat.id ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Catalogue Grid */}
        {filtered.length > 0 ? (
          <div className="grid-3">
            {filtered.map((item) => (
              <FurnitureCard
                key={item.id}
                item={item}
                addedRecently={recentlyAddedId === item.id}
                onAddToRoom={handleAddToRoom}
                onPreviewAR={(sku, color) => setArTarget({ sku, color })}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 className="t-h3">No furniture matches your current filters</h3>
            <p className="t-muted">Reset filters to view the full 12-piece studio catalogue.</p>
            <button type="button" className="btn btn--secondary" onClick={resetAll}>
              <RotateCcw size={15} />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>

      {arTarget && (
        <Suspense fallback={null}>
          <ARPreviewModal
            open
            key={arTarget.sku.id}
            initialFurniture={arTarget.sku}
            initialColor={arTarget.color}
            onClose={() => setArTarget(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
