import { Routes, Route } from "react-router-dom";
import Home from "./component/Home/Home";
import Login from "./component/Auth/login";
import Product from "./component/Product/productDetail";

import Header from "./component/Header/header";
import Footer from "./component/Footer /footer";

import CetegoryPage from "./component/CetegoryPage/cetegoryPage";

import CheckOutPage from "./component/Checkout-page/check-out";

import Cart from "./component/Cart/cart";
function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product/:id/:name" element={<Product />} />
        <Route path="/cetegory" element={<CetegoryPage />} />
        <Route path="/check-out/:id/:name" element={<CheckOutPage />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
