import { Link } from 'react-router-dom';
import { ArrowRight, Ruler, Layers, Smartphone, CheckCircle2 } from 'lucide-react';

const STAGES = [
  {
    icon: Ruler,
    step: 'Step 01',
    title: 'Select your room & calibrate dimensions',
    body: 'Choose a starter room template or input your room width, depth, and ceiling height in meters. Toggle daylight windows and the 0.5 m scale grid to match real architectural proportions.',
  },
  {
    icon: Layers,
    step: 'Step 02',
    title: 'Choose furniture & surface finishes',
    body: 'Browse curated sofas, beds, dining tables, seating, storage, lighting, and decor. Swap upholstery fabrics, timber stains, and wall limewash palettes directly in the studio.',
  },
  {
    icon: CheckCircle2,
    step: 'Step 03',
    title: 'Validate clearances & ergonomics',
    body: 'DesignLens continuously checks object footprints against room walls and neighboring furniture, surfacing real-time overlap warnings and occupancy percentages before you commit.',
  },
  {
    icon: Smartphone,
    step: 'Step 04',
    title: 'Preview in 3D or WebXR AR',
    body: 'Inspect the completed room from isometric, front, corner, or top-down architectural plans. On WebXR-capable mobile browsers, launch floor hit-testing to preview pieces at 1:1 scale.',
  },
];

export default function HowItWorks() {
  return (
    <div className="section">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head__copy">
            <span className="t-label">Spatial Design Workflow</span>
            <h1 className="t-h2" style={{ marginTop: 6 }}>
              How DesignLens bridges room planning and AR
            </h1>
            <p className="t-lead">
              Built around true-to-scale spatial validation so you confirm fit, circulation, and
              finish harmony before purchasing furniture.
            </p>
          </div>
          <Link to="/studio" className="btn btn--primary">
            <span>Try the Studio</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid-2" style={{ marginBottom: 56 }}>
          {STAGES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--hairline)',
                  borderRadius: 'var(--r-lg)',
                  padding: 'var(--s-6)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="t-label" style={{ color: 'var(--gold)' }}>
                    {s.step}
                  </span>
                  <Icon size={20} color="var(--accent)" />
                </div>
                <h2 className="t-h3">{s.title}</h2>
                <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--t-small)' }}>{s.body}</p>
              </div>
            );
          })}
        </div>

        <div
          className="split-2"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--hairline)',
            borderRadius: 'var(--r-lg)',
            padding: 'var(--s-6)',
          }}
        >
          <div>
            <span className="t-label">AR Compatibility &amp; Honesty</span>
            <h2 className="t-h3" style={{ marginTop: 8 }}>
              3D Studio Preview vs. Live WebXR AR
            </h2>
            <p style={{ color: 'var(--ink-secondary)', marginTop: 12, fontSize: 'var(--t-small)' }}>
              Desktop browsers rarely include SLAM spatial tracking hardware. DesignLens detects
              browser WebXR (immersive-ar and hit-test) and getUserMedia capabilities at
              runtime—offering true hit-test floor placement on supported Android ARCore devices,
              camera overlay calibration where a webcam exists, and a calibrated 1:1 3D scale view
              everywhere else.
            </p>
            <div className="btn-row" style={{ marginTop: 20 }}>
              <Link to="/studio?ar=1" className="btn btn--primary btn--sm">
                Test AR Capability Now
              </Link>
              <Link to="/furniture" className="btn btn--secondary btn--sm">
                Explore Catalogue
              </Link>
            </div>
          </div>
          <img
            src="/assets/img/photo-f186239762-960.jpg"
            alt="Contemporary dining and kitchen layout showing warm timber furniture"
            style={{ borderRadius: 'var(--r-md)', aspectRatio: '4 / 3', objectFit: 'cover' }}
          />
        </div>
      </div>
    </div>
  );
}
