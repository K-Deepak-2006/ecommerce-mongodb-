const { ObjectId } = require("mongodb");
const { getDb } = require("../config/db");

const usersCollection = () => getDb().collection("users");

const createUser = async (userData) => {
  return await usersCollection().insertOne(userData);
};

const getAllUsers = async () => {
  return await usersCollection().find().toArray();
};

const getUserById = async (id) => {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id");
  return await usersCollection().findOne({ _id: new ObjectId(id) });
};

const updateUser = async (id, data) => {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id");
  return await usersCollection().updateOne(
    { _id: new ObjectId(id) },
    { $set: data },
  );
};

const deleteUser = async (id) => {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id");
  return await usersCollection().deleteOne({ _id: new ObjectId(id) });
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
