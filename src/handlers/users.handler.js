const usersService = require("../services/users.service");

const createUser = async (req, res) => {
  try {
    const result = await usersService.createUser(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await usersService.getAllUsers();
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await usersService.getUserById(req.params.id);
    res.json({ success: true, data: user });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes("invalid id"))
      return res.status(400).json({ success: false, message: "Invalid id" });
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const result = await usersService.updateUser(req.params.id, req.body);
    res.json({ success: true, data: result });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes("invalid id"))
      return res.status(400).json({ success: false, message: "Invalid id" });
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const result = await usersService.deleteUser(req.params.id);
    res.json({ success: true, data: result });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes("invalid id"))
      return res.status(400).json({ success: false, message: "Invalid id" });
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
