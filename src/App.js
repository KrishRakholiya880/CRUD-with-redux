import { Route, Routes } from "react-router-dom";
// CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
// Pages & Components
import Home from "./Pages/Home/Home";
import Header from "./Components/Header/Header";
import Product from "./Pages/Product/Product";
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import Login from "./Pages/Login/Login";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { authUser } from "./Redux/store";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const savedUser = localStorage.getItem("userData");
    if (savedUser) {
      dispatch(authUser(JSON.parse(savedUser)));
    }
  }, [dispatch]);

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/products/:productId" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
