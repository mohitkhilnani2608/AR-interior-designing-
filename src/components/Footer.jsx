import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <div className="footer__brand">DESIGNLENS</div>
            <p className="footer__tagline">
              True-to-scale 3D interior design and spatial AR planning for residential rooms, studios,
              and modern furniture collections.
            </p>
          </div>

          <div>
            <h3 className="footer__col-title">Platform</h3>
            <ul className="footer__list">
              <li>
                <Link to="/studio" className="footer__link">
                  3D Design Studio
                </Link>
              </li>
              <li>
                <Link to="/furniture" className="footer__link">
                  Furniture Catalogue
                </Link>
              </li>
              <li>
                <Link to="/explore" className="footer__link">
                  Explore Inspirations
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="footer__link">
                  Project Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Workflow</h3>
            <ul className="footer__list">
              <li>
                <Link to="/how-it-works" className="footer__link">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/studio?ar=1" className="footer__link">
                  WebXR AR Preview
                </Link>
              </li>
              <li>
                <Link to="/saved" className="footer__link">
                  Saved Designs
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer__link">
                  About DesignLens
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Room Categories</h3>
            <ul className="footer__list">
              <li>
                <Link to="/explore?category=Modern+Living+Room" className="footer__link">
                  Modern Living Room
                </Link>
              </li>
              <li>
                <Link to="/explore?category=Minimal+Bedroom" className="footer__link">
                  Minimal Bedroom
                </Link>
              </li>
              <li>
                <Link to="/explore?category=Contemporary+Kitchen" className="footer__link">
                  Contemporary Kitchen
                </Link>
              </li>
              <li>
                <Link to="/explore?category=Compact+Apartment" className="footer__link">
                  Compact Apartment
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {CURRENT_YEAR} DesignLens Interior Technologies. All rights reserved.</span>
          <span>Photographs via Wikimedia Commons &amp; Unsplash (CC0 / CC BY).</span>
        </div>
      </div>
    </footer>
  );
}
