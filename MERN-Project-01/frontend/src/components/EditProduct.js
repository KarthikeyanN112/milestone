import { useState } from "react";
import { updateProduct } from "../services/ProductService";

export default function EditProduct({ product, refresh, clear }) {
  const [form, setForm] = useState({ ...product });

  const submit = async (e) => {
    e.preventDefault();
    await updateProduct(product.productId, form);
    refresh();
    clear();
  };

  return (
    <form onSubmit={submit} className="border p-3 mt-3 bg-light">
      <h5>Edit Product</h5>

      <input
        className="form-control mb-2"
        value={form.productId}
        disabled
      />

      <input
        className="form-control mb-2"
        value={form.productName}
        onChange={e => setForm({ ...form, productName: e.target.value })}
      />

      <input
        className="form-control mb-2"
        value={form.productDescription}
        onChange={e => setForm({ ...form, productDescription: e.target.value })}
      />

      <input
        className="form-control mb-2"
        value={form.manufacturer}
        onChange={e => setForm({ ...form, manufacturer: e.target.value })}
      />

      <input
        type="date"
        className="form-control mb-2"
        value={form.manufacturingDate?.substring(0,10)}
        onChange={e => setForm({ ...form, manufacturingDate: e.target.value })}
      />

      <input
        className="form-control mb-2"
        value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })}
      />

      <input
        className="form-control mb-2"
        value={form.quantity}
        onChange={e => setForm({ ...form, quantity: e.target.value })}
      />

      <button className="btn btn-success me-2">Update</button>
      <button className="btn btn-secondary" onClick={clear}>Cancel</button>
    </form>
  );
}
