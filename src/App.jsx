import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import AddProduct from './pages/AddProduct';
import Products from './pages/Products';
import ToastContainer from './components/ToastContainer';
import './styles/global.css';
import './styles/components.css';

const initialData = [
  { id: 1, name: 'Wireless Mouse', price: 29.99, description: 'Ergonomic 2.4GHz office mouse.' },
  { id: 2, name: 'Mechanical Keyboard', price: 89.99, description: 'RGB backlit mechanical tactile switches.' }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : initialData;
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const addProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: Date.now() }]);
    addToast('Product added successfully!', 'success');
  };

  const updateProductPrice = (id, newPrice) => {
    setProducts(products.map(p => p.id === id ? { ...p, price: parseFloat(newPrice) || 0 } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    addToast('Product deleted successfully!', 'info');
  };

  return (
    <Router>
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode(!darkMode)} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/add" element={<AddProduct onAdd={addProduct} />} />
          <Route path="/products" element={
            <Products 
              products={products} 
              onUpdatePrice={updateProductPrice} 
              onDelete={deleteProduct}
              triggerToast={addToast}
            />
          } />
        </Routes>
      </main>
      <ToastContainer toasts={toasts} />
    </Router>
  );
}