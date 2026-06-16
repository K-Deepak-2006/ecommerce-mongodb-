const { ObjectId } = require("mongodb");
const { getDb } = require("../config/db");

const ordersCollection = () => getDb().collection("orders");

// orderData: { userId, items: [{ productId, qty }], total }
const createOrder = async (orderData) => {
  // minimal validation
  if (!orderData.userId) throw new Error("userId required");
  if (!Array.isArray(orderData.items) || orderData.items.length === 0)
    throw new Error("items required");
  return await ordersCollection().insertOne(orderData);
};

const getAllOrders = async () => {
  return await ordersCollection().find().toArray();
};

const getOrderById = async (id) => {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id");
  return await ordersCollection().findOne({ _id: new ObjectId(id) });
};

const updateOrder = async (id, data) => {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id");
  return await ordersCollection().updateOne(
    { _id: new ObjectId(id) },
    { $set: data },
  );
};

const deleteOrder = async (id) => {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id");
  return await ordersCollection().deleteOne({ _id: new ObjectId(id) });
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
