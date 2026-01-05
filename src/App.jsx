import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import ProductTable from "./components/ProductTable";
import ProductCardGrid from "./components/ProductCardGrid";
import useDebounce from "./hooks/useDebounce";
import "./App.css";

const INITIAL_PRODUCTS = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics", stock: 10 },
  { id: 2, name: "Mobile", price: 20000, category: "Electronics", stock: 15 },
  { id: 3, name: "Chair", price: 3000, category: "Furniture", stock: 5 },
  { id: 4, name: "Table", price: 8000, category: "Furniture", stock: 3 },
  { id: 5, name: "Headphones", price: 2500, category: "Electronics", stock: 20 },
  { id: 6, name: "Monitor", price: 12000, category: "Electronics", stock: 7 },
  { id: 7, name: "Keyboard", price: 1500, category: "Electronics", stock: 30 },
  { id: 8, name: "Mouse", price: 800, category: "Electronics", stock: 40 },
  { id: 9, name: "Sofa", price: 25000, category: "Furniture", stock: 2 },
  { id: 10, name: "Bed", price: 40000, category: "Furniture", stock: 1 },
  { id: 11, name: "Speaker", price: 6000, category: "Electronics", stock: 12 },
  { id: 12, name: "Cupboard", price: 18000, category: "Furniture", stock: 4 }
];

const ITEMS_PER_PAGE = 4;

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("table");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: ""
  });

  const debouncedSearch = useDebounce(search, 500);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.price || !form.category || !form.stock) return;

    if (editingId) {
      setProducts(prev =>
        prev.map(p =>
          p.id === editingId
            ? { ...p, ...form, price: +form.price, stock: +form.stock }
            : p
        )
      );
    } else {
      setProducts(prev => [
        ...prev,
        { id: Date.now(), ...form, price: +form.price, stock: +form.stock }
      ]);
    }

    setForm({ name: "", price: "", category: "", stock: "" });
    setEditingId(null);
  }

  function startEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock
    });
  }

  return (
    <div className="app-container">
      <h1>Product Management App</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        />
        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={e => setForm({ ...form, stock: e.target.value })}
        />
        <button type="submit">
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>

      <SearchBar value={search} onChange={setSearch} />

      <button onClick={() => setView(v => (v === "table" ? "card" : "table"))}>
        Switch to {view === "table" ? "Card" : "List"} View
      </button>

      {view === "table" ? (
        <ProductTable
          products={paginatedProducts}
          onEdit={startEdit}
        />
      ) : (
        <ProductCardGrid
          products={paginatedProducts}
          onEdit={startEdit}
        />
      )}

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => p - 1)}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(p => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
