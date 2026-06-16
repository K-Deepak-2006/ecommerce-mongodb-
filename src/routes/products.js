const express = require("express");
const router = express.Router();
const handler = require("../handlers/products.handler");

router.post("/", handler.createProduct);
router.get("/", handler.getAllProducts);
router.get("/:id", handler.getProductById);
router.put("/:id", handler.updateProduct);
router.delete("/:id", handler.deleteProduct);

module.exports = router;
