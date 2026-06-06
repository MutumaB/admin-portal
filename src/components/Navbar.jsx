import { Link } from 'react-router-dom';

export default function Navbar({ darkMode, onToggleTheme }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">Admin Dashboard</div>
      <div className="nav-controls">
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/add">Add Product</Link>
        </div>
        <button 
          className="theme-toggle" 
          onClick={onToggleTheme} 
          aria-label="toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}