const { connectDb } = require("./src/config/db");
const app = require("./src/app");
require('dotenv').config();

// initialize DB then start server
connectDb()
  .then(() => console.log("ecm: DB initialized"))
  .catch((err) => {
    console.error("ecm: DB connection failed", err);
    process.exit(1);
  });

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`ecm: Server listening on ${PORT}`));

module.exports = app;
