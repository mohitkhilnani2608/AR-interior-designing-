import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, RotateCcw } from 'lucide-react';
import { INSPIRATIONS, ROOM_CATEGORIES } from '../data/inspirations';
import { useApp } from '../context/AppContext';
import DesignCard from '../components/DesignCard';

const STYLE_FILTERS = ['All Styles', 'Scandinavian', 'Contemporary', 'Architectural', 'Minimal'];

export default function Explore() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { savedInspirationIds, toggleSavedInspiration } = useApp();

  const initialCat = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(
    ROOM_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [selectedStyle, setSelectedStyle] = useState('All Styles');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return INSPIRATIONS.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      const styleOk = selectedStyle === 'All Styles' || item.style === selectedStyle;
      const q = query.trim().toLowerCase();
      const searchOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.paletteName.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return catOk && styleOk && searchOk;
    });
  }, [selectedCategory, selectedStyle, query]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedStyle('All Styles');
    setQuery('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="section">
      <div className="wrap">
        <div className="section-head" style={{ marginBottom: 32 }}>
          <div className="section-head__copy">
            <span className="t-label">Design Inspiration</span>
            <h1 className="t-h2" style={{ marginTop: 6 }}>
              Curated rooms, palettes &amp; spatial layouts
            </h1>
            <p className="t-lead">
              Explore modern living rooms, small-space solutions, and calm Scandinavian interiors.
              Save ideas or load any room straight into 3D.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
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
          <div className="filter-grid-2">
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
                placeholder="Search by room, colour palette, or design style..."
                aria-label="Search inspirations"
                style={{ paddingLeft: 38 }}
              />
            </div>

            <select
              className="select"
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
              aria-label="Filter by architectural style"
            >
              {STYLE_FILTERS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {ROOM_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn--sm ${active ? 'btn--primary' : 'btn--secondary'}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inspiration Grid */}
        {filtered.length > 0 ? (
          <div className="grid-3">
            {filtered.map((insp) => (
              <DesignCard
                key={insp.id}
                mode="inspiration"
                title={insp.title}
                subtitle={`${insp.style} · ${insp.paletteName}`}
                category={insp.category}
                image={insp.image}
                paletteHex={insp.paletteHex}
                isSaved={savedInspirationIds.includes(insp.id)}
                onOpen={() => navigate(`/studio?inspiration=${insp.id}`)}
                onToggleSave={() => toggleSavedInspiration(insp.id, insp.title)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 className="t-h3">No inspirations match those filters</h3>
            <p className="t-muted">Try clearing your search term or selecting all categories.</p>
            <button type="button" className="btn btn--secondary" onClick={resetFilters}>
              <RotateCcw size={15} />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
