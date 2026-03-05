import React from "react";
import { useDispatch, useSelector } from "react-redux";
// CSS
import "./Header.css";
// Routing
import { Link, NavLink } from "react-router-dom";
// Actions
import { logoutUser, setSearchKey } from "../../Redux/store";

const Header = () => {
  // Dispatch
  const dispatch = useDispatch();

  // Selectors
  const searchKey = useSelector((state) => state.searchKey);
  const authData = useSelector((state) => state.authData);

  // Logout function
  const handleLogout = () => {
    dispatch(logoutUser());
    localStorage.removeItem("userData");
  };

  return (
    <header className="header">
      <div className="container">
        <div className="row d-flex justify-content-between align-items-center">
          <div className="col col-3">
            <div className="logo">
              <h1>
                <Link to={"/"} className="text-light">
                  LOGO
                </Link>
              </h1>
            </div>
          </div>
          <div className="col col-5">
            <div className="nav-menu">
              <ul className="m-0 p-0">
                <li>
                  <NavLink to={"/"}>Home</NavLink>
                </li>
                <li>
                  <NavLink to={"/products"}>Products</NavLink>
                </li>
              </ul>
            </div>
          </div>
          <div className="col col-4 text-end">
            <div className="d-flex justify-content-end align-items-center gap-3">
              <div className="search-area d-flex align-items-center gap-2">
                <input
                  type="text"
                  placeholder="Search products"
                  value={searchKey}
                  onChange={(e) => dispatch(setSearchKey(e.target.value))}
                />
                <i className="fa-solid fa-magnifying-glass fs-3"></i>
              </div>
              <div className="login-signup">
                {authData ? (
                  <Link
                    to={"/"}
                    className="btn btn-danger"
                    onClick={handleLogout}>
                    Logout
                  </Link>
                ) : (
                  <Link to={"/login"} className="btn btn-primary">
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
