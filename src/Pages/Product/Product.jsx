import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeProducts, showAllProducts } from "../../Redux/store";
import DataCard from "../../Components/DataCard/DataCard";

const Product = () => {
  // Dispatch
  const dispatch = useDispatch();

  // Selectors
  const products = useSelector((state) => state.products);
  const searchKey = useSelector((state) => state.searchKey);

  // Filtering products by search bar
  const filterProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchKey.toLowerCase())
  );

  // Remove product
  const removeProduct = async (id) => {
    const response = await fetch(`https://dummyjson.com/products/${id}`, {
      method: "DELETE",
    });
    const resData = await response.json();
    console.log(resData);
    dispatch(removeProducts(id));
  };

  // Displaying products
  useEffect(() => {
    const showData = async (id) => {
      const response = await fetch(`https://dummyjson.com/products`);
      const resData = await response.json();
      dispatch(showAllProducts(resData.products));
    };
    showData();
  }, [dispatch]);
  return (
    <div>
      <h1 className="my-5 text-center">All Products</h1>
      <div className="d-flex justify-content-center align-items-center flex-wrap">
        {filterProducts.map((item) => (
          <DataCard
            key={item.id}
            id={item.id}
            image={item.images}
            title={item.title}
            description={item.description}
            category={item.category}
            price={item.price}
            rating={item.rating}
            onRemove={() => removeProduct(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Product;
