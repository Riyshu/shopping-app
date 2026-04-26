import React, { useContext } from "react";
import { CartContext } from "../utils/CartContext";
import axios from "../utils/axios";
import { AuthContext } from "../utils/AuthContext";
import { toast } from "react-toastify";

const Cart = () => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useContext(CartContext);

  //Increasing Quantity of Product
  //--------------------------------
  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item,
    );
    setCart(updated);
  };

  //Decreasing Quantity of Product
  //--------------------------------
  const decreaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item,
    );
    setCart(updated);
  };

  //Removing Item
  //--------------------------------
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  //Handle Buy Option
  //--------------------------------
  const handleBuy = async () => {
    try {
      if (!user) {
        toast.warn("Please login first");
        return;
      }

      await axios.post("/orders/add", {
        customerName: user.username, // later from login
        city: user.city, // later dynamic
        cart,
      });

      toast.success("Order Placed Successfully!");

      setCart([]); // clear cart after order
    } catch (error) {
      console.error(error);
      toast.error("Your Cart is Empty");
    }
  };

  return (
    <div className="p-10 w-full">
      <h1 className="text-4xl mb-5">
        <i class="ri-shopping-cart-2-line"></i> Cart
      </h1>

      {cart.length === 0 ? (
        <h2>Cart is empty</h2>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-2 p-3 mb-3 w-[70%] ml-[15%] rounded-lg"
            >
              <div className="flex items-center gap-4 w-[28%]">
                <img src={item.image} className="w-16 h-16 object-cover" />
                <h2>{item.title}</h2>
              </div>

              <div className="flex items-center gap-3 text-lg w-[14%]">
                <button
                  className="cursor-pointer"
                  onClick={() => decreaseQty(item.id)}
                >
                  -
                </button>
                <span>{item.qty}</span>
                <button
                  className="cursor-pointer"
                  onClick={() => increaseQty(item.id)}
                >
                  +
                </button>
              </div>

              <h3 className="text-lg w-[14%]">${item.price * item.qty}</h3>

              <button
                onClick={() => removeItem(item.id)}
                className="text-md text-red-500 cursor-pointer w-[14%]"
              >
                <i class="ri-delete-bin-6-line"></i>Remove
              </button>
            </div>
          ))}

          <h2 className="text-xl mt-5">Total: ${total.toFixed(2)}</h2>
        </>
      )}
      <button
        onClick={handleBuy}
        className="mt-5 bg-green-500 text-white px-5 py-2 rounded cursor-pointer"
      >
        Buy Now
      </button>
    </div>
  );
};

export default Cart;
