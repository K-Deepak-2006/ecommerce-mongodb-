const { ObjectId } = require("mongodb");
const { getDb } = require("../config/db");

const productsCollection = () => getDb().collection("products");

const createProduct = async (productData) => {
  return await productsCollection().insertOne(productData);
};

const getAllProducts = async () => {
  return await productsCollection().find().toArray();
};

const getProductById = async (id) => {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id");
  return await productsCollection().findOne({ _id: new ObjectId(id) });
};

const updateProduct = async (id, data) => {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id");
  return await productsCollection().updateOne(
    { _id: new ObjectId(id) },
    { $set: data },
  );
};

const deleteProduct = async (id) => {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id");
  return await productsCollection().deleteOne({ _id: new ObjectId(id) });
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
