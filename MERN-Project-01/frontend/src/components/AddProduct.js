import { useState } from "react";
import { addProduct } from "../services/ProductService";

export default function AddProduct({ refresh }) {
  const [form, setForm] = useState({
    productName: "",
    productDescription: "",
    manufacturer: "",
    manufacturingDate: "",
    price: "",
    quantity: ""
  });

  const submit = async (e) => {
    e.preventDefault();
    await addProduct(form);
    refresh();
    setForm({
      productName: "",
      productDescription: "",
      manufacturer: "",
      manufacturingDate: "",
      price: "",
      quantity: ""
    });
  };

  return (
    <form onSubmit={submit} style={{ border: "1px solid black", padding: "10px", marginTop: "10px" }}>
      <h3>Add Product</h3>

      <input placeholder="Product Name" value={form.productName}
        onChange={e => setForm({ ...form, productName: e.target.value })} /><br /><br />

      <input placeholder="Description" value={form.productDescription}
        onChange={e => setForm({ ...form, productDescription: e.target.value })} /><br /><br />

      <input placeholder="Manufacturer" value={form.manufacturer}
        onChange={e => setForm({ ...form, manufacturer: e.target.value })} /><br /><br />

      <input type="date" value={form.manufacturingDate}
        onChange={e => setForm({ ...form, manufacturingDate: e.target.value })} /><br /><br />

      <input placeholder="Price" value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })} /><br /><br />

      <input placeholder="Quantity" value={form.quantity}
        onChange={e => setForm({ ...form, quantity: e.target.value })} /><br /><br />

      <button type="submit">Add Product</button>
    </form>
  );
}
