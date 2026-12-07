import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

import { ProductProvider } from "./component/contextAPI/contextAPI.jsx";
import { CategoryProvider } from "./component/ContextAPI/categoryContext.jsx";
import { ProductsProvider } from "./component/ContextAPI/productContex.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CategoryProvider>
        <ProductsProvider>
          <ProductProvider>
            <App />
          </ProductProvider>
        </ProductsProvider>
      </CategoryProvider>
    </BrowserRouter>
  </StrictMode>,
);
