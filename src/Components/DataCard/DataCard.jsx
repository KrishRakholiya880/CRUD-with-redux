import React from "react";
import { useSelector } from "react-redux";
// CSS
import "./DataCard.css";
// Routing
import { Link } from "react-router-dom";

const DataCard = ({
  id,
  image,
  title,
  description,
  category,
  price,
  rating,
  onEdit,
  onRemove,
}) => {
  // Selectors
  const authData = useSelector((state) => state.authData);

  return (
    <>
      <Link to={`/products/${id}`} className="card-div">
        <div className="img-div text-center">
          <img
            src={Array.isArray(image) ? image[0] : image}
            alt="data-images"
            className="img-fluid"
          />
        </div>
        <p>
          <b>Title:</b> {title.length > 10 ? title.slice(0, 10) + "..." : title}
        </p>
        <p>
          <b>Description:</b>
          {description.length > 20
            ? description.slice(0, 15) + "..."
            : description}
        </p>
        <p>
          <b>Category:</b> {category}
        </p>
        <p>
          <b>Ratings:</b> {rating}
        </p>
        <p>
          <b>Price:</b> ${price}
        </p>
        {authData ? (
          <div className="d-flex justify-content-start align-items-center">
            <div className="btn-div">
              <button
                className="edit-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onEdit();
                }}>
                Edit
              </button>
              <button
                className="remove-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onRemove();
                }}>
                Remove
              </button>
            </div>
          </div>
        ) : (
          <></>
        )}
      </Link>
    </>
  );
};

export default DataCard;
