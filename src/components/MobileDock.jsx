import { NavLink } from 'react-router-dom';
import { Home, Compass, Box, Sofa, Bookmark } from 'lucide-react';

const DOCK_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/studio', label: '3D Studio', icon: Box, highlight: true },
  { to: '/furniture', label: 'Catalog', icon: Sofa },
  { to: '/saved', label: 'Saved', icon: Bookmark },
];

export default function MobileDock() {
  return (
    <nav className="mobile-dock" aria-label="Mobile quick navigation">
      {DOCK_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `mobile-dock__item${isActive ? ' is-active' : ''}${
                item.highlight ? ' is-highlight' : ''
              }`
            }
          >
            <Icon size={19} strokeWidth={2} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
