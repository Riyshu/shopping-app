import { useEffect, useState, useContext } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../utils/AuthContext";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("/orders");

        // filter only logged-in user orders
        const userOrders = res.data.filter(
          (order) => order.customerName === user?.username,
        );

        setOrders(userOrders);
      } catch (err) {
        console.error(err);
      }
    };

    fetchOrders();
  }, [user]);

  return (
    <div className="p-10 mt-20">
      <h1 className="text-2xl mb-5">
        <i class="ri-history-line"></i> Order History
      </h1>

      {orders.length === 0 ? (
        <h2>No orders yet</h2>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="border p-4 mb-3 rounded">
            <h2>
              <b>Products:</b> {order.products}
            </h2>
            <p>
              <b>Total:</b> ${order.total}
            </p>
            <p>
              <b>City:</b> {order.city}
            </p>
            <p>
              <b>Date:</b> {order.date}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default OrderHistory;
