import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LayoutDashboard, Bookmark, LogOut, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore Designs', to: '/explore' },
  { label: 'Furniture', to: '/furniture' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About', to: '/about' },
];

export default function Navbar() {
  const { user, signOut, setAuthModalOpen } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Link to="/" className="nav__brand" onClick={closeDrawer}>
          <span className="nav__mark" aria-hidden="true" />
          <span>DESIGNLENS</span>
        </Link>

        <nav className="nav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
          >
            Dashboard
          </NavLink>
        </nav>

        <div className="nav__actions">
          {user ? (
            <div className="nav__signin-desktop" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Link to="/saved" className="btn btn--ghost btn--sm" title="Saved Designs">
                <Bookmark size={15} />
                <span>Saved</span>
              </Link>
              <Link to="/dashboard" className="btn btn--secondary btn--sm">
                <User size={14} />
                <span>{user.name.split(' ')[0]}</span>
              </Link>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={signOut}
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn--ghost nav__signin-desktop"
              onClick={() => setAuthModalOpen(true)}
            >
              Sign In
            </button>
          )}

          <button
            type="button"
            className="btn btn--primary"
            onClick={() => navigate('/studio')}
          >
            Get Started
          </button>

          <button
            type="button"
            className="nav__toggle"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            {drawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="nav__drawer" role="dialog" aria-label="Mobile navigation">
          <div className="nav__drawer-links">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="nav__drawer-link"
                onClick={closeDrawer}
              >
                <span>{item.label}</span>
              </Link>
            ))}
            <Link to="/dashboard" className="nav__drawer-link" onClick={closeDrawer}>
              <span>Dashboard</span>
              <LayoutDashboard size={18} />
            </Link>
            <Link to="/saved" className="nav__drawer-link" onClick={closeDrawer}>
              <span>Saved Designs</span>
              <Bookmark size={18} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {user ? (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => {
                  signOut();
                  closeDrawer();
                }}
              >
                Sign Out ({user.name})
              </button>
            ) : (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => {
                  closeDrawer();
                  setAuthModalOpen(true);
                }}
              >
                Sign In
              </button>
            )}
            <Link to="/studio" className="btn btn--primary" onClick={closeDrawer}>
              Open 3D Design Studio
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
