import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Box, Palette, Smartphone } from 'lucide-react';
import Hero from '../components/Hero';
import DesignCard from '../components/DesignCard';
import { INSPIRATIONS, ROOM_CATEGORIES } from '../data/inspirations';
import { useApp } from '../context/AppContext';

const CAPABILITIES = [
  {
    icon: Box,
    title: 'Visualise Your Space',
    description:
      'Model true-to-scale walls, windows, and natural daylight at exact meter dimensions before ordering a single piece.',
    image: '/assets/img/photo-f62125506-960.jpg',
    alt: 'Minimalist living room with natural light and low timber furniture',
    to: '/studio',
    cta: 'Open 3D Room',
  },
  {
    icon: Palette,
    title: 'Design Your Interiors',
    description:
      'Place procedural 3D sofas, tables, lighting, and storage, then compare wood tones, upholstery weaves, and wall plaster.',
    image: '/assets/img/photo-f192968130-960.jpg',
    alt: 'Contemporary kitchen and open-plan dining room interior',
    to: '/furniture',
    cta: 'Browse Furniture',
  },
  {
    icon: Smartphone,
    title: 'Experience AR',
    description:
      'Inspect real-world scale in your room with WebXR floor hit-testing on supported devices or live camera overlay calibration.',
    image: '/assets/img/photo-f187101716-960.jpg',
    alt: 'Warm walnut dining table and chairs arranged in natural daylight',
    to: '/studio?ar=1',
    cta: 'Launch AR Check',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Select your room.',
    detail:
      'Choose a room preset or enter exact wall width, depth, ceiling height, and window placement.',
  },
  {
    step: '02',
    title: 'Choose your furniture.',
    detail:
      'Browse sofas, beds, dining tables, seating, lighting, and storage scaled to real product dimensions.',
  },
  {
    step: '03',
    title: 'Customise your interiors.',
    detail:
      'Adjust placement, orientation, upholstery colours, timber finishes, and wall plaster palettes.',
  },
  {
    step: '04',
    title: 'Preview your design in 3D or AR.',
    detail:
      'Orbit the 3D scene to verify walkway clearances, then inspect furniture at 1:1 scale via WebXR AR.',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const { savedInspirationIds, toggleSavedInspiration } = useApp();

  const categories = ROOM_CATEGORIES.filter((c) => c !== 'All');

  return (
    <>
      <Hero />

      {/* Three Core Capabilities */}
      <section className="section section--surface" id="capabilities">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="t-label">Core Capabilities</span>
              <h2 className="t-h2">Built for spatial clarity before you buy</h2>
              <p className="t-lead">
                Replace guesswork with real-world proportions, material previews, and live room
                validation.
              </p>
            </div>
            <Link to="/how-it-works" className="btn btn--secondary">
              See Full Workflow
            </Link>
          </div>

          <div className="grid-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article key={cap.title} className="card card--interactive">
                  <div className="card__media">
                    <img src={cap.image} alt={cap.alt} loading="lazy" decoding="async" />
                  </div>
                  <div className="card__body">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent)' }}>
                      <Icon size={18} />
                      <span className="t-label" style={{ color: 'var(--accent)' }}>
                        Capability
                      </span>
                    </div>
                    <h3 className="card__title">{cap.title}</h3>
                    <p className="card__desc">{cap.description}</p>
                    <div className="card__footer">
                      <Link to={cap.to} className="btn btn--secondary btn--sm">
                        <span>{cap.cta}</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" id="how-it-works">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="t-label">How It Works</span>
              <h2 className="t-h2">From empty floor plan to confident layout</h2>
            </div>
            <Link to="/studio" className="btn btn--primary">
              <span>Open 3D Studio</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--hairline)',
                  borderRadius: 'var(--r-lg)',
                  padding: 'var(--s-5)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--gold)',
                    letterSpacing: '0.08em',
                  }}
                >
                  STEP {item.step}
                </span>
                <h3 className="t-h3" style={{ fontSize: '1.3rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-muted)' }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Categories & Editorial Gallery */}
      <section className="section section--surface" id="explore-gallery">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="t-label">Explore Interiors</span>
              <h2 className="t-h2">Architectural room collections</h2>
              <p className="t-lead">
                Open any curated room directly in the 3D Design Studio to rearrange pieces or test
                new finishes.
              </p>
            </div>
            <Link to="/explore" className="btn btn--secondary">
              View All Inspirations
            </Link>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 'var(--s-6)',
            }}
          >
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/explore?category=${encodeURIComponent(cat)}`}
                className="btn btn--secondary btn--sm"
              >
                {cat}
              </Link>
            ))}
          </div>

          <div className="grid-3">
            {INSPIRATIONS.map((insp) => (
              <DesignCard
                key={insp.id}
                mode="inspiration"
                title={insp.title}
                subtitle={`${insp.style} · ${insp.dimensionsLabel}`}
                category={insp.category}
                image={insp.image}
                paletteHex={insp.paletteHex}
                isSaved={savedInspirationIds.includes(insp.id)}
                onOpen={() => navigate(`/studio?inspiration=${insp.id}`)}
                onToggleSave={() => toggleSavedInspiration(insp.id, insp.title)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Final Editorial CTA */}
      <section className="section section--dark">
        <div
          className="wrap"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 32,
          }}
        >
          <div style={{ maxWidth: '52ch' }}>
            <span className="t-label">Ready to Begin</span>
            <h2 className="t-h2" style={{ marginTop: 10 }}>
              Your dream home starts with an idea.
            </h2>
            <p className="t-lead" style={{ marginTop: 14 }}>
              Launch the interactive 3D room studio, configure your dimensions, and save layouts
              to your workspace.
            </p>
          </div>
          <div className="btn-row">
            <Link to="/studio" className="btn btn--inverse btn--lg">
              <span>Start Your Design</span>
              <ArrowRight size={17} />
            </Link>
            <Link
              to="/furniture"
              className="btn btn--secondary btn--lg"
              style={{ color: 'var(--ink-inverse)', borderColor: 'var(--hairline-inverse)' }}
            >
              Browse Catalogue
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
