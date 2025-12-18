const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  productId: { type: String, unique: true },
  productName: String,
  productDescription: String,
  manufacturer: String,
  manufacturingDate: Date,
  price: Number,
  quantity: Number
});

module.exports = mongoose.model("Product", ProductSchema);
