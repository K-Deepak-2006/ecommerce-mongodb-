const usersModel = require("../models/users.model");

const createUser = async (userData) => {
  if (!userData.name) throw new Error("name is required");
  return await usersModel.createUser(userData);
};

const getAllUsers = async () => {
  return await usersModel.getAllUsers();
};

const getUserById = async (id) => {
  return await usersModel.getUserById(id);
};

const updateUser = async (id, data) => {
  return await usersModel.updateUser(id, data);
};

const deleteUser = async (id) => {
  return await usersModel.deleteUser(id);
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
