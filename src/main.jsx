import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

import { ProductProvider } from "./component/ContextAPI/contextAPI.jsx";
import { CategoryProvider } from "./component/ContextAPI/categoryContext.jsx";
import { ProductsProvider } from "./component/ContextAPI/productContex.jsx";
import { AuthProvider } from "./component/ContextAPI/authContext.jsx";
import { ProfileProvider } from "./component/ContextAPI/profileContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ProfileProvider>
          <CategoryProvider>
            <ProductsProvider>
              <ProductProvider>
                <App />
              </ProductProvider>
            </ProductsProvider>
          </CategoryProvider>
        </ProfileProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
