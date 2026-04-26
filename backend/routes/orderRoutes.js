import express from "express";
import { readData, writeData } from "../utils/excel.js";
import { v4 as uuid } from "uuid";

const router = express.Router();

router.get("/", (req, res) => {
  const orders = readData("Orders");
  res.json(orders);
});

router.post("/add", (req, res) => {
  const { customerName, city, cart } = req.body;

  if (!cart || cart.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const orders = readData("Orders");

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const newOrder = {
    id: uuid(),
    customerName,
    city,
    products: cart.map((item) => item.title).join(", "),
    total,
    date: new Date().toLocaleDateString(),
  };

  orders.push(newOrder);

  writeData("Orders", orders);

  res.json({ message: "Order saved successfully", order: newOrder });
});

export default router;
