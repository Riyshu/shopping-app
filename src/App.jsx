import React from "react";
import Home from "./components/Home";
import Details from "./components/Details";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Create from "./components/Create";
import Edit from "./components/Edit";
import Cart from "./components/Cart";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Register from "./components/Register";
import OrderHistory from "./components/OrderHistory";

const App = () => {
  const { search, pathname } = useLocation();

  return (
    <div className="flex h-screen w-screen">
      {(pathname != "/" || search.length > 0) && (
        <Link to="/" className="absolute text-red-400 left-[17%] top-[5%]">
          <i class="ri-home-4-line"></i> Home
        </Link>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrderHistory />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
