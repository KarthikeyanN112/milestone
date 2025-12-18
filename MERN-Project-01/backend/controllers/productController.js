const Product = require("../models/Product");
const { v4: uuidv4 } = require("uuid");

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

exports.addProduct = async (req, res) => {
  const product = new Product({
    productId: uuidv4(),
    ...req.body
  });
  await product.save();
  res.json(product);
};

exports.updateProduct = async (req, res) => {
  const updated = await Product.findOneAndUpdate(
    { productId: req.params.id },
    req.body,
    { new: true }
  );
  res.json(updated);
};

exports.deleteProduct = async (req, res) => {
  await Product.findOneAndDelete({ productId: req.params.id });
  res.json({ message: "Product deleted" });
};
