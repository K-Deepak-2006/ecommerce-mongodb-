const productsModel = require("../models/products.model");

const createProduct = async (productData) => {
  if (!productData.name) throw new Error("name is required");
  return await productsModel.createProduct(productData);
};

const getAllProducts = async () => {
  return await productsModel.getAllProducts();
};

const getProductById = async (id) => {
  return await productsModel.getProductById(id);
};

const updateProduct = async (id, data) => {
  return await productsModel.updateProduct(id, data);
};

const deleteProduct = async (id) => {
  return await productsModel.deleteProduct(id);
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
