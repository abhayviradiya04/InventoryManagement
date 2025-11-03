import React, { useEffect, useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import ProductForm from './ProductForm';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProducts, setEditingProducts] = useState(null);
  

  
  const API_URL = 'https://690876702d902d0651b06d0c.mockapi.io/products';

  
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };
  //add Product
  const addProducts = async (expense) => {
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense)
      });
      fetchProducts();
    } catch (err) {
      console.error('Error adding expense:', err);
    }
  };

  // Update products
  const updateProducts = async (id, updatedExpense) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedExpense)
      });
      fetchProducts();
      setEditingProducts(null);
    } catch (err) {
      console.error('Error updating product:', err);
    }
  };

  // Delete products
  const deleteProducts = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setProducts(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };


  return (
     <div className="container">
      <h1>Inventory Management</h1>

      <div className="top">
        <ProductForm
          onAdd={addProducts}
          onUpdate={updateProducts}
          editingProduct={editingProducts}
          cancelEdit={() => setEditingProducts(null)}
        />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ProductList
          products={products}
          onEdit={setEditingProducts}
          onDelete={deleteProducts}
        />
      )}
    </div>
  );
}

export default App;
