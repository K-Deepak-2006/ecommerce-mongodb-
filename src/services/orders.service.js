const ordersModel = require("../models/orders.model");

const createOrder = async (orderData) => {
  return await ordersModel.createOrder(orderData);
};

const getAllOrders = async () => {
  return await ordersModel.getAllOrders();
};

const getOrderById = async (id) => {
  return await ordersModel.getOrderById(id);
};

const updateOrder = async (id, data) => {
  return await ordersModel.updateOrder(id, data);
};

const deleteOrder = async (id) => {
  return await ordersModel.deleteOrder(id);
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
