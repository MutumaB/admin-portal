import { useState } from 'react';

export default function Products({ products, onUpdatePrice, onDelete, triggerToast }) {
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);
  const [tempPrice, setTempPrice] = useState('');

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const startEditing = (product) => {
    setEditId(product.id);
    setTempPrice(product.price);
  };

  const savePriceUpdate = (id) => {
    const numeric = parseFloat(tempPrice);
    if (isNaN(numeric) || numeric <= 0) {
      triggerToast('Price updates must be positive numbers!', 'error');
      return;
    }
    onUpdatePrice(id, tempPrice);
    setEditId(null);
    triggerToast('Unit pricing adjusted successfully.', 'success');
  };

  return (
    <div>
      <input
        type="text"
        className="search-box"
        placeholder="🔍 Filter assets in real time..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p style={{ textAlign: 'center', opacity: 0.6, marginTop: '3rem' }}>No products match criteria.</p>
      ) : (
        <div className="product-grid">
          {filtered.map((product) => (
            <article key={product.id} className="product-card">
              <div>
                <h3 className="card-title">{product.name}</h3>
                <p className="card-desc">{product.description || 'No descriptive summary added.'}</p>
              </div>

              <div>
                <div className="card-price">
                  {editId === product.id ? (
                    <div className="inline-edit-group">
                      <span>$</span>
                      <input
                        type="number"
                        className="inline-input"
                        step="0.01"
                        value={tempPrice}
                        onChange={(e) => setTempPrice(e.target.value)}
                      />
                    </div>
                  ) : (
                    <span>${product.price.toFixed(2)}</span>
                  )}
                </div>

                <div className="card-actions">
                  {editId === product.id ? (
                    <button className="btn btn-primary" onClick={() => savePriceUpdate(product.id)}>
                      Save
                    </button>
                  ) : (
                    <button className="btn btn-secondary" onClick={() => startEditing(product)}>
                      Edit Price
                    </button>
                  )}
                  <button className="btn btn-danger" onClick={() => onDelete(product.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}