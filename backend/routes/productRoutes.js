import express from "express";
import { readData, writeData } from "../utils/excel.js";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// ✅ GET all products
router.get("/", (req, res) => {
  const products = readData("Products");
  res.json(products);
});

// ✅ ADD product
router.post("/", (req, res) => {
  const products = readData("Products");

  const newProduct = {
    id: uuidv4(),
    ...req.body,
  };

  products.push(newProduct);
  writeData("Products", products);

  res.json({ message: "Product added", product: newProduct });
  //   res.json(newProduct);
});

export default router;
