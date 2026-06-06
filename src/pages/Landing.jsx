import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="landing-hero">
      <h1>E-Commerce Central Management</h1>
      <p style={{ marginBottom: '2rem', fontSize: '1.2rem', opacity: 0.8 }}>
        Control catalog arrays, alter unit values, monitor global distribution pipelines.
      </p>
      <Link to="/products" className="btn btn-primary" style={{ textDecoration: 'none' }}>
        Open Workspace Catalog
      </Link>
    </div>
  );
}