const productsService = require("../services/products.service");

const createProduct = async (req, res) => {
  try {
    const result = await productsService.createProduct(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await productsService.getAllProducts();
    res.json({ success: true, data: products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const p = await productsService.getProductById(req.params.id);
    res.json({ success: true, data: p });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes("invalid id"))
      return res.status(400).json({ success: false, message: "Invalid id" });
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const result = await productsService.updateProduct(req.params.id, req.body);
    res.json({ success: true, data: result });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes("invalid id"))
      return res.status(400).json({ success: false, message: "Invalid id" });
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const result = await productsService.deleteProduct(req.params.id);
    res.json({ success: true, data: result });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes("invalid id"))
      return res.status(400).json({ success: false, message: "Invalid id" });
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
