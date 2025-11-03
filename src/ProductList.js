import './ProductList.css'

export default function ProductList({ products, onEdit, onDelete }) {
  if (!products || products.length === 0) return <p>No products yet.</p>;

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Price (₹)</th>
          <th>Image URL</th>
          <th>Details</th>
          <th>Quantity</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {products.map(exp => (
          <tr key={exp.id}>
            <td>{exp.name}</td>
            <td>{exp.price}</td>
           <td>
  <img src={exp.img} alt={exp.name} className="product-img" />
</td>

            <td>{exp.details}</td>
            <td>{exp.quantity}</td>
            <td>
              <button onClick={() => onEdit(exp)}>Edit</button>
              <button onClick={() => {
                if (window.confirm('Are you sure you want to delete this product?')) onDelete(exp.id);
              }}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
