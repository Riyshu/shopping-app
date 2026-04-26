import React, { useContext, useEffect, useState } from "react";
import Nav from "./Nav";
import { Link, useLocation } from "react-router-dom";
import { ProductContext } from "../utils/Context";
import Loading from "./Loading";
import axios from "../utils/axios";
const Home = () => {
  const [products] = useContext(ProductContext);
  const { search } = useLocation();
  const category = decodeURIComponent(search.split("=")[1]);

  const [filterproducts, setfilterproducts] = useState(null);

  const getproductscategory = async () => {
    try {
      const { data } = await axios.get(`/products/category/${category}`);
      setfilterproducts(data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    console.log(category);
    if (!filterproducts || category == "undefined") setfilterproducts(products);
    if (category != "undefined") {
      //getproductscategory();
      setfilterproducts(products.filter((p) => p.category == category));
    }
  }, [category, products]);

  return products ? (
    <>
      <Nav />

      <div className="w-[85%] px-5 pt-[5%] flex flex-wrap overflow-x-hidden overflow-y-auto">
        {filterproducts &&
          filterproducts.map(
            (
              p,
              i, //'&&' ka mtlb filterproducts hone par hi filterproducts dikhana.
            ) => (
              <Link
                key={p.id}
                to={`/details/${p.id}`}
                className="mr-3 card p-5 border shadow rounded w-[18%] h-[30vh] flex flex-col justify-center items-center"
              >
                <div
                  className="hover:scale-110 mb-3 w-full h-[80%] bg-contain bg-no-repeat bg-center"
                  style={{
                    backgroundImage: `url(${p.image})`,
                  }}
                ></div>
                <h1 className="hover:text-blue-300 text-sm">{p.title}</h1>
              </Link>
            ),
          )}
      </div>
    </>
  ) : (
    <Loading />
  );
};

export default Home;
