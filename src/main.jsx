import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

import { ProductProvider } from "./component/ContextAPI/contextAPI.jsx";
import { CategoryProvider } from "./component/ContextAPI/categoryContext.jsx";
import { ProductsProvider } from "./component/ContextAPI/productContex.jsx";
import { AuthProvider } from "./component/ContextAPI/userContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CategoryProvider>
          <ProductsProvider>
            <ProductProvider>
              <App />
            </ProductProvider>
          </ProductsProvider>
        </CategoryProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
