import { NavLink } from 'react-router-dom';
import { Home, Users, Syringe, Megaphone, ClipboardList } from 'lucide-react';
import styles from './Navbar.module.css';

const links = [
  { to: '/', icon: Home, label: 'Início' },
  { to: '/children', icon: Users, label: 'Crianças' },
  { to: '/campaigns', icon: Megaphone, label: 'Campanhas' },
  { to: '/vaccines', icon: Syringe, label: 'Vacinas' },
];

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      {links.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`}
        >
          <Icon size={22} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
