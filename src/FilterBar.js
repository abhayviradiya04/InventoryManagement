import React from 'react';

export default function FilterBar({ categories, value, onChange }) {
  return (
    <div className="filter-bar">
      <label>Filter by category: </label>
      <select value={value} onChange={e => onChange(e.target.value)}>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
}
