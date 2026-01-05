export default function ProductCardGrid({ products, onEdit }) {
  return (
    <div className="card-grid">
      {products.map(p => (
        <div className="card" key={p.id}>
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <p>{p.category}</p>
          <p>Stock: {p.stock}</p>
          <button className="edit-btn" onClick={() => onEdit(p)}>
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}
