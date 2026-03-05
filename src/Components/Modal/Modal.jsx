import React, { useEffect, useState } from "react";
// CSS
import "./Modal.css";

const Modal = ({ onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    images: "",
    title: "",
    description: "",
    category: "",
    rating: "",
    price: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        images: initialData.images ? initialData.images[0] : "",
        title: initialData.title ? initialData.title : "",
        description: initialData.description ? initialData.description : "",
        category: initialData.category ? initialData.category : "",
        rating: initialData.rating ? initialData.rating : "",
        price: initialData.price ? initialData.price : "",
      });
    } else {
      setFormData({
        images: "",
        title: "",
        description: "",
        category: "",
        rating: "",
        price: "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      ...formData,
      images: [formData.images],
    };
    onSubmit(newProduct);
    onClose();
    setFormData({
      images: "",
      title: "",
      description: "",
      category: "",
      rating: "",
      price: "",
    });
  };
  return (
    <div className="add-product-modal-overlay">
      <div className="add-product-modal d-flex flex-column gap-4">
        <div className="modal-title d-flex justify-content-between align-items-center">
          <h3>{initialData ? "Update Product" : "Add Product"}</h3>
          <button className="close-btn" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="modal-inputs">
          <form className="d-flex flex-column gap-3" onSubmit={handleSubmit}>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="image" className="w-100">
                Image URL:
              </label>
              <input
                type="file"
                name="images"
                placeholder="Select an image"
                className="form-control w-100"
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    images: e.target.files[0]
                      ? [URL.createObjectURL(e.target.files[0])]
                      : [],
                  }))
                }
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="title" className="w-100">
                Product Title:
              </label>
              <input
                type="text"
                name="title"
                placeholder="Enter product title"
                className="form-control w-100"
                value={formData.title}
                onChange={handleChange}
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="description" className="w-100">
                Product Description:
              </label>
              <input
                type="text"
                name="description"
                placeholder="Enter product description"
                className="form-control w-100"
                value={formData.description}
                onChange={handleChange}
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="category" className="w-100">
                Product Category:
              </label>
              <input
                type="text"
                name="category"
                placeholder="Enter product category"
                className="form-control w-100"
                value={formData.category}
                onChange={handleChange}
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="rating" className="w-100">
                Product Rating:
              </label>
              <input
                type="number"
                name="rating"
                placeholder="Enter product rating"
                className="form-control w-100"
                value={formData.rating}
                onChange={handleChange}
              />
            </div>
            <div className="d-flex flex-column gap-2">
              <label htmlFor="price" className="w-100">
                Product Price:
              </label>
              <input
                type="number"
                name="price"
                placeholder="Enter product price"
                className="form-control w-100"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
            <button className="w-100 text-center btn btn-success mt-3">
              {initialData ? "Update Product" : "Add Product"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Modal;
