import express from "express";
import { readData, writeData } from "../utils/excel.js";
import { v4 as uuid } from "uuid";

const router = express.Router();

// REGISTER
router.post("/register", (req, res) => {
  const { username, password, city } = req.body;

  const users = readData("Customers");

  const userExists = users.find((u) => u.username === username);

  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const newUser = {
    id: uuid(),
    username,
    password,
    city,
  };

  users.push(newUser);
  writeData("Customers", users);

  res.json({ message: "User registered successfully" });
});

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const users = readData("Customers");

  const user = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login success", user });
});

export default router;
