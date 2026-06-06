import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddProduct({ onAdd }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', price: '', description: '' });
  const [touched, setTouched] = useState({ name: false, price: false });

  const nameError = touched.name && form.name.trim() === '';
  const priceError = touched.price && (form.price === '' || parseFloat(form.price) <= 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, price: true });

    if (form.name.trim() === '' || form.price === '' || parseFloat(form.price) <= 0) {
      return;
    }

    onAdd({ ...form, price: parseFloat(form.price) });
    navigate('/products');
  };

  return (
    <div className="form-card">
      <h2 style={{ marginBottom: '1.5rem' }}>Register New Asset</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Product Name *</label>
          <input
            id="name"
            type="text"
            className={`form-control ${nameError ? 'error-field' : ''}`}
            value={form.name}
            onBlur={() => setTouched({ ...touched, name: true })}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {nameError && <span className="error-msg">Product designation required</span>}
        </div>

        <div className="form-group">
          <label htmlFor="price">Base Evaluation Price ($) *</label>
          <input
            id="price"
            type="number"
            step="0.01"
            className={`form-control ${priceError ? 'error-field' : ''}`}
            value={form.price}
            onBlur={() => setTouched({ ...touched, price: true })}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          {priceError && <span className="error-msg">Price must be greater than zero</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Functional Details Description</label>
          <textarea
            id="description"
            rows="4"
            className="form-control"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          Save to Inventory Matrix
        </button>
      </form>
    </div>
  );
}