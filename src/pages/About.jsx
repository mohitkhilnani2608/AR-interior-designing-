import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="section">
      <div className="wrap">
        <div className="split-2" style={{ marginBottom: 64 }}>
          <div>
            <span className="t-label">About DesignLens</span>
            <h1 className="t-h2" style={{ marginTop: 8 }}>
              Architectural clarity for everyday spaces
            </h1>
            <p className="t-lead" style={{ marginTop: 16 }}>
              Buying furniture from flat product photography creates uncertainty around scale,
              walkway clearance, and how finishes read together in natural light.
            </p>
            <p style={{ color: 'var(--ink-secondary)', marginTop: 16 }}>
              DesignLens combines a lightweight, metric-accurate Three.js room planner with WebXR
              augmented reality checks—built with clean modular separation between UI, spatial
              validation, and persistence so designs transition effortlessly from local browser
              drafts to cloud-backed workflows.
            </p>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <Link to="/studio" className="btn btn--primary">
                <span>Open Design Studio</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/dashboard" className="btn btn--secondary">
                Go to Dashboard
              </Link>
            </div>
          </div>

          <div
            style={{
              borderRadius: 'var(--r-lg)',
              overflow: 'hidden',
              border: '1px solid var(--hairline)',
            }}
          >
            <img
              src="/assets/img/photo-f189229280-960.jpg"
              alt="Contemporary interior space with warm wood finishes and natural daylight"
              style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
            />
          </div>
        </div>

        <div className="grid-3">
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--hairline)',
              borderRadius: 'var(--r-lg)',
              padding: 24,
            }}
          >
            <div className="t-label">Precision</div>
            <h2 className="t-h3" style={{ marginTop: 8 }}>
              Metric 1:1 Proportions
            </h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--t-small)', marginTop: 8 }}>
              Every furniture piece is modeled at real-world width, depth, and height with
              live boundary clamping and collision detection.
            </p>
          </div>

          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--hairline)',
              borderRadius: 'var(--r-lg)',
              padding: 24,
            }}
          >
            <div className="t-label">Architecture</div>
            <h2 className="t-h3" style={{ marginTop: 8 }}>
              API-Ready Persistence
            </h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--t-small)', marginTop: 8 }}>
              Projects, furniture placements, and inspiration bookmarks run via an abstracted
              repository layer backed by versioned localStorage.
            </p>
          </div>

          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--hairline)',
              borderRadius: 'var(--r-lg)',
              padding: 24,
            }}
          >
            <div className="t-label">Performance</div>
            <h2 className="t-h3" style={{ marginTop: 8 }}>
              Lazy-Loaded 3D Engine
            </h2>
            <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--t-small)', marginTop: 8 }}>
              Route-level code splitting isolates WebGL/Three.js bundles from editorial browsing
              so catalog and inspiration pages load instantaneously.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
