const express = require("express");
const router = express.Router();
const handler = require("../handlers/orders.handler");

router.post("/", handler.createOrder);
router.get("/", handler.getAllOrders);
router.get("/:id", handler.getOrderById);
router.put("/:id", handler.updateOrder);
router.delete("/:id", handler.deleteOrder);

module.exports = router;
