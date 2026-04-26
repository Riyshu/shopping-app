import React, { useContext } from "react";
import { ProductContext } from "../utils/Context";
import { Link } from "react-router-dom";
import { AuthContext } from "../utils/AuthContext";

const Nav = () => {
  const [products] = useContext(ProductContext);
  const { user, setUser } = useContext(AuthContext);

  let distinct_category =
    products && products.reduce((acc, cv) => [...acc, cv.category], []);
  distinct_category = [...new Set(distinct_category)];
  console.log(distinct_category);

  const color = () => {
    return `rgba(${(Math.random() * 255).toFixed()},${(
      Math.random() * 255
    ).toFixed()},${(Math.random() * 255).toFixed()},0.4)`;
  };

  return (
    <nav className="w-[15%] h-full bg-zinc-100 flex flex-col items-center pt-5">
      {/* BUTTONS */}

      <div className="flex flex-col items-center w-[80%] gap-2">
        <Link
          to="/create"
          className="py-2 px-5 border rounded border-blue-400 text-blue-500 w-full hover:border-blue-200 hover:text-blue-200"
        >
          Add new product
        </Link>
        <Link
          to="/cart"
          className="text-lg justify-center items-center flex w-full bg-green-500 text-white py-1 rounded hover:bg-green-700"
        >
          <i class="ri-shopping-cart-2-line"></i> Cart
        </Link>

        {user ? (
          <button
            onClick={() => setUser(null)}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            Login
          </Link>
        )}

        {user && (
          <Link
            to="/orders"
            className="text-purple-500 px-3 py-1 rounded hover:bg-gray-200 hover:text-purple-400"
          >
            <i class="ri-history-line"></i> Order History
          </Link>
        )}
      </div>
      <hr className="w-[80%] my-3" />
      <h1 className="text-2xl mb-3 w-[80%]">Category Filter</h1>
      <div className="w-[80%]">
        {distinct_category.map((c, i) => (
          <Link
            key={i}
            to={`/?category=${c}`}
            className="flex items-center mb-3 hover:text-[#3B4953] uppercase"
          >
            <span
              style={{ backgroundColor: color() }}
              className="rounded-full mr-2 w-[15px] h-[15px]"
            ></span>
            {c}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Nav;
