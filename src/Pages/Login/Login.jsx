import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authUser } from "../../Redux/store";

const Login = () => {
  // Dispatch
  const dispatch = useDispatch();
  // Navigate
  const navigate = useNavigate();

  // States
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState({
    username: "",
    password: "",
  });

  // handleChange function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // handleSubmit function
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Login API
    try {
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "emilys",
          password: "emilyspass",
        }),
      });

      const resData = await response.json();

      // Validation
      if (resData.username !== formData.username) {
        setError({ username: "Username is incorrect", password: "" });
      } else if (formData.password !== "emilyspass") {
        setError({ username: "", password: "Password is incorrect" });
      } else {
        setError({ username: "", password: "" });
        dispatch(authUser(resData));
        localStorage.setItem("userData", JSON.stringify(resData));
        navigate("/");
      }
    } catch (err) {
      console.error("Error:", error.message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center w-100 h-100vh">
      <div className="signup-form">
        <form onSubmit={handleSubmit}>
          <h3 className="text-center">Log in</h3>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              type="text"
              className="form-control"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
            {error.username && <p className="text-danger">{error.username}</p>}
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            {error.password && <p className="text-danger">{error.password}</p>}
          </div>

          <button type="submit" className="btn btn-primary">
            Submit
          </button>
          <p className="mt-3">
            New here? &nbsp;
            <Link className="text-primary fw-bold" to="/signup">
              Create a new account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
