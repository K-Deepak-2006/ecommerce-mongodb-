const { MongoClient } = require("mongodb");
let db;

const connectDb = async () => {
  const uri = process.env.MONGO_URI || "mongodb://localhost:27017";
  const client = new MongoClient(uri);
  await client.connect();
  db = client.db(process.env.DB_NAME || "ecm");
  console.log("ecm: DB connected");
};

const getDb = () => db;

module.exports = { connectDb, getDb };
