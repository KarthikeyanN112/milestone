import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../services/ProductService";
import AddProduct from "./AddProduct";
import EditProduct from "./EditProduct";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [fields, setFields] = useState({
    productName: true,
    manufacturer: true,
    price: true,
    quantity: true
  });

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  const filtered = products.filter(p =>
    p.productName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h2>Products Inventory</h2>

      <input
        placeholder="Search"
        onChange={e => setSearch(e.target.value)}
      />

      <div>
        {Object.keys(fields).map(f => (
          <label key={f} style={{ marginRight: "10px" }}>
            <input
              type="checkbox"
              checked={fields[f]}
              onChange={() =>
                setFields({ ...fields, [f]: !fields[f] })
              }
            />
            {f}
          </label>
        ))}
      </div>

      {/* ADD PRODUCT */}
      <AddProduct refresh={load} />

      {/* EDIT PRODUCT */}
      {selectedProduct && (
        <EditProduct
          product={selectedProduct}
          refresh={load}
          clear={() => setSelectedProduct(null)}
        />
      )}

      <hr />

      {/* PRODUCT LIST */}
      {filtered.map(p => (
        <div
          key={p.productId}
          style={{ border: "1px solid gray", margin: "5px", padding: "5px" }}
        >
          {fields.productName && <p>Name: {p.productName}</p>}
          {fields.manufacturer && <p>Manufacturer: {p.manufacturer}</p>}
          {fields.price && <p>Price: {p.price}</p>}
          {fields.quantity && <p>Quantity: {p.quantity}</p>}

          <button
            onClick={() => setSelectedProduct(p)}
            style={{ marginRight: "10px" }}
          >
            Edit
          </button>

          <button
            onClick={() => deleteProduct(p.productId).then(load)}
          >
            Delete
          </button>
        </div>
      ))}
    </>
  );
}
