# Full Stack Shopping Application

A full-stack e-commerce application built using **React (Vite)** for the frontend and **Node.js + Express** for the backend.
The application currently uses **Excel (.xlsx)** as a data storage layer for managing products, users, and orders.

---

## Overview

This project demonstrates the implementation of a basic shopping system, including authentication, product browsing, cart management, and order handling.
It is designed as a learning-focused project with a clear structure that can be extended into a production-ready system.

---

## Features

* User authentication (Login / Register)
* Product listing and product details view
* Add to cart and remove from cart
* Quantity management for cart items
* Order placement functionality
* Order history tracking per user
* Protected routes based on authentication

---

## Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS
* Context API (State Management)

### Backend

* Node.js
* Express.js
* RESTful API architecture

### Data Storage

* Excel (.xlsx) used as a lightweight database

---

## Project Structure

```bash
shopping/
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── utils/
│   └── server.js
│
├── src/
│   ├── components/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Riyshu/shopping-app.git
cd shopping-app
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Start the backend server

```bash
node server.js
```

### 5. Start the frontend application

```bash
npm run dev
```

---

## Limitations (Current Implementation)

* Excel is used as a data store, which is not suitable for concurrent or large-scale applications
* Product data in orders is not fully normalized (stored as combined values)
* No token-based authentication (e.g., JWT) implemented yet
* No deployment or environment configuration setup

---

## Future Improvements

* Replace Excel storage with MongoDB or PostgreSQL
* Normalize database structure (Orders, Order_Items, Products)
* Implement JWT-based authentication
* Add role-based access control
* Improve API validation and error handling
* Deploy frontend and backend services
* Integrate analytics/dashboard layer

---

## Author

Rishab Shivkumar Vaish
Mumbai, India
GitHub: https://github.com/Riyshu

---

## License

This project is for educational purposes and personal learning.
