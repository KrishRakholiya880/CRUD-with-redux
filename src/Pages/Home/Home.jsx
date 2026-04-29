import React, { useEffect, useState } from "react";
import "./Home.css";
import { useDispatch, useSelector } from "react-redux";
// Component
import DataCard from "../../Components/DataCard/DataCard";
import Modal from "../../Components/Modal/Modal";
// Actions
import {
  showAllProducts,
  addNewProduct,
  updateProduct,
  removeProducts,
} from "../../Redux/store";

const Home = () => {
  const limit = 15;
  // Dispatch
  const dispatch = useDispatch();

  // Selectors
  const products = useSelector((state) => state.products);
  const searchKey = useSelector((state) => state.searchKey);
  const authData = useSelector((state) => state.authData);

  // State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);

  // Filtering products by search bar
  const filterProducts = Array.isArray(products)
    ? products.filter((item) =>
        item.title.toLowerCase().includes(searchKey.toLowerCase()),
      )
    : [];

  // Displaying products
  useEffect(() => {
    const showData = async () => {
      try {
        const response = await fetch(
          `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
        );
        const resData = await response.json();
        setTotal(resData.total);
        dispatch(showAllProducts(resData.products));
      } catch (err) {
        console.log(err);
      }
    };
    showData();
  }, [dispatch, skip]);

  // Add New Product
  const addProduct = async (newData) => {
    try {
      const response = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newData),
      });
      const resData = await response.json();
      dispatch(addNewProduct(resData));
    } catch (err) {
      console.log(err);
    }
  };

  // Update Product
  const handleEdit = (productData) => {
    setEditingProduct(productData);
    setIsModalOpen(true);
  };
  const updateProductData = async (newData) => {
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${editingProduct.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newData),
        },
      );
      const resData = await response.json();
      dispatch(updateProduct(resData));
    } catch (err) {
      console.log(err);
    }
  };

  // Remove product
  const removeProduct = async (id) => {
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`, {
        method: "DELETE",
      });
      const resData = await response.json();
      console.log(resData);
      dispatch(removeProducts(id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <div className="container">
        <div className="mt-5">
          {authData && (
            <button
              className="btn btn-primary ms-4"
              onClick={() => {
                setIsModalOpen(true);
              }}>
              Add Product
            </button>
          )}
        </div>
        {/* Modal */}
        {isModalOpen && (
          <Modal
            onClose={() => setIsModalOpen(false)}
            onSubmit={editingProduct ? updateProductData : addProduct}
            initialData={editingProduct}
          />
        )}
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
              onEdit={() => handleEdit(item)}
              onRemove={() => removeProduct(item.id)}
            />
          ))}
        </div>
        {filterProducts.length < total && (
          <div className="text-center my-3">
            <button
              className="btn btn-primary"
              onClick={() => setSkip(skip + limit)}>
              Show More
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
