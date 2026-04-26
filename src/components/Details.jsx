// video time 02:12:00

import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
// import axios from "../utils/axios";
import Loading from "./Loading";
import { AuthContext } from "../utils/AuthContext";
import { ProductContext } from "../utils/Context";
import { CartContext } from "../utils/CartContext";
import { toast } from "react-toastify";

const Details = () => {
  const navigate = useNavigate();
  const [products, setproducts] = useContext(ProductContext);
  const [product, setproduct] = useState(null);
  const { id } = useParams();
  const [activeImg, setActiveImg] = useState(null);
  const [cart, setCart] = useContext(CartContext);
  const { user } = useContext(AuthContext);

  // const getsingleproducts = async () => {
  //   try {
  //     const { data } = await axios.get(`/products/${id}`);
  //     setproduct(data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // useEffect(() => {
  //   if (!product) {
  //     setproduct(products.filter((p) => p.id == id)[0]);
  //   }
  // }, []);

  useEffect(() => {
    if (products && products.length > 0) {
      const found = products.find((p) => p.id == id);
      setproduct(found);

      // 🔥 Set default image
      setActiveImg(found?.image || found?.images?.[0]);
    }
  }, [products, id]);

  const ProductDeleteHandler = (id) => {
    const filterproducts = products.filter((p) => p.id !== id);
    setproducts(filterproducts);
    localStorage.setItem("products", JSON.stringify(filterproducts));
    navigate("/");
  };

  // ADD-TO-CART OPTION
  const addToCart = () => {
    const exists = cart.find((item) => item.id === product.id);
    if (!user) {
      toast.warn("Please login first");
    }

    if (exists) {
      const updated = cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
      );
      setCart(updated);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  return product ? (
    <div className="w-[70%] flex h-full justify-between items-center m-auto p-[10%]">
      <div className="flex gap-4 w-[40%]">
        {/* Thumbnails */}
        <div className="flex flex-col gap-2">
          {product?.images?.map((img, i) => (
            <img
              key={i}
              src={img}
              onClick={() => setActiveImg(img)}
              className="w-14 h-14 object-cover cursor-pointer border hover:scale-105"
            />
          ))}
        </div>

        {/* Main Image */}
        <div>
          <img
            src={activeImg}
            className="object-contain h-[300px] w-[200px] border transition-transform duration-300 hover:scale-110"
          />
        </div>
      </div>

      <div className="content w-[50%]">
        <h1 className="text-3xl">{product.title}</h1>
        <h3 className="text-zinc-500 my-5">{product.category}</h3>
        <h2 className="text-red-400">$ {product.price}</h2>
        <p className="mb-[5%]">{product.description}</p>

        {/* ----BUTTON---- */}

        <div className="flex items-center gap-4 mt-5">
          <Link
            to={`/edit/${product.id}`}
            className="py-2 px-4 border rounded border-blue-300 text-blue-400"
          >
            <i class="ri-pencil-line"></i> Edit
          </Link>

          <button
            onClick={addToCart}
            className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer"
          >
            <i class="ri-shopping-cart-2-line"></i> Add to Cart
          </button>

          <button
            onClick={() => ProductDeleteHandler(product.id)}
            className="py-2 px-4 border rounded border-red-300 text-red-400 cursor-pointer"
          >
            <i class="ri-delete-bin-6-line"></i> Delete
          </button>
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Details;
