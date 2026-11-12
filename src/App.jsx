import { Routes, Route } from "react-router-dom";
import Home from "./component/Home/Home";
import Login from "./component/Auth/login";
import Product from "./component/Product/productDetail";

import Header from "./component/Header/header";
import Footer from "./component/Footer /footer";

import CetegoryPage from "./component/CetegoryPage/cetegoryPage";
function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product/:id/:name" element={<Product />} />
        <Route path="/cetegory" element={<CetegoryPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
