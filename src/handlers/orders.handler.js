const ordersService = require("../services/orders.service");

const createOrder = async (req, res) => {
  try {
    const result = await ordersService.createOrder(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await ordersService.getAllOrders();
    res.json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const o = await ordersService.getOrderById(req.params.id);
    res.json({ success: true, data: o });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes("invalid id"))
      return res.status(400).json({ success: false, message: "Invalid id" });
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateOrder = async (req, res) => {
  try {
    const result = await ordersService.updateOrder(req.params.id, req.body);
    res.json({ success: true, data: result });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes("invalid id"))
      return res.status(400).json({ success: false, message: "Invalid id" });
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const result = await ordersService.deleteOrder(req.params.id);
    res.json({ success: true, data: result });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes("invalid id"))
      return res.status(400).json({ success: false, message: "Invalid id" });
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
