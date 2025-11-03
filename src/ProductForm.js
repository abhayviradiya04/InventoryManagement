import React, { useEffect, useState } from 'react';
import './ProductForm.css';

const defaultForm = { name: '', price: '', img: '', details: '', quantity: '' };

export default function ProductForm({ onAdd, editingProduct, onUpdate, cancelEdit }) {
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (editingProduct) setForm(editingProduct);
    else setForm(defaultForm);
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.img || !form.details || !form.quantity) {
      alert('Please fill all fields.');
      return;
    }

    const productData = {
      name: form.name,
      price: Number(form.price),
      img: form.img,
      details: form.details,
      quantity: form.quantity,
    };

    if (editingProduct) onUpdate(editingProduct.id, productData);
    else onAdd(productData);

    setForm(defaultForm);
  };

  return (
    <div className="form-card">
      <h3>{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Product Name" />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price (₹)" type="number" />
        <input name="img" value={form.img} onChange={handleChange} placeholder="Image URL" />
        <input name="details" value={form.details} onChange={handleChange} placeholder="Product Details" />
        <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Quantity" />

        <div className="form-actions">
          <button type="submit">{editingProduct ? 'Update' : 'Add'}</button>
          {editingProduct && <button type="button" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>
    </div>
  );
}
