import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import Context from "./utils/Context.jsx";
import { ToastContainer, toast } from "react-toastify";
import CartContextProvider from "./utils/CartContext";
import AuthProvider from "./utils/AuthContext";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <CartContextProvider>
      <Context>
        <BrowserRouter>
          <App />
          <ToastContainer position="top-center" />
        </BrowserRouter>
      </Context>
    </CartContextProvider>
  </AuthProvider>,
);
