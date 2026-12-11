import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero__grid">
        <div>
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>DESIGN • VISUALISE • EXPERIENCE</span>
          </div>

          <h1 className="t-hero">Your Space. Your Vision. Your Reality.</h1>

          <p className="t-lead hero__lead">
            Reimagine your interiors, experiment with furniture and experience your dream space
            before making it real.
          </p>

          <div className="btn-row hero__actions">
            <Link to="/studio" className="btn btn--primary btn--lg">
              <span>Start Designing</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/explore" className="btn btn--secondary btn--lg">
              <Compass size={17} />
              <span>Explore Inspirations</span>
            </Link>
          </div>

          <div className="hero__specs" aria-label="Platform capabilities">
            <div>
              <div className="hero__spec-val tabular">1:1 m</div>
              <div className="hero__spec-label">True-to-scale 3D room dimensions</div>
            </div>
            <div>
              <div className="hero__spec-val tabular">12 SKUs</div>
              <div className="hero__spec-label">Curated procedural 3D furniture</div>
            </div>
            <div>
              <div className="hero__spec-val">WebXR</div>
              <div className="hero__spec-label">Browser AR &amp; camera calibration</div>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <img
            src="/assets/img/photo-f195256271-1280.jpg"
            srcSet="/assets/img/photo-f195256271-500.jpg 500w, /assets/img/photo-f195256271-960.jpg 960w, /assets/img/photo-f195256271-1280.jpg 1280w"
            sizes="(max-width: 980px) 100vw, 52vw"
            alt="Contemporary sunlit living room with warm wood tones, tailored sofa seating, and floor-to-ceiling windows"
            fetchPriority="high"
          />

          <div className="hero__annotation hero__annotation--a">
            <span className="hero__annotation-dot" aria-hidden="true" />
            <span className="font-mono">5.60 m × 4.40 m • Living Salon</span>
          </div>

          <div className="hero__annotation hero__annotation--b">
            <span className="hero__annotation-dot" aria-hidden="true" />
            <span>Nordic Oak &amp; Belgian Bouclé</span>
          </div>
        </div>
      </div>
    </section>
  );
}
