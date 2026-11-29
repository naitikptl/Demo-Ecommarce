import { useNavigate } from "react-router-dom";
import "./cetegory.css";
import { useState, useEffect } from "react";

import { useProducts } from "../contextAPI/contextAPI";
import { useCategories } from "../ContextAPI/categoryContext";
import axios from "axios";

function CetegoryPage() {
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_BACKEND_API_URL;

  const token = localStorage.getItem("user");

  const { getMainCategory, mainCategory } = useCategories();

  const [minPrice, setMinPrice] = useState("0");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [categories, setCategories] = useState([]);
  const { products, brands } = useProducts();
  const productsPerPage = 20;
  const [currentPage, setCurrentPage] = useState(1);
  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;

  useEffect(() => {
    // const fetchCategoryDate = async () => {
    //   try {
    //     const response = await axios.get(`${baseURL}/category`, {
    //       headers: {
    //         Authorization: token,
    //       },
    //     });
    //     console.log(response.data);
    //     setCategories(response.data.data);
    //   } catch (error) {
    //     console.error("backend error", error.response?.data ?? error);
    //   }
    // };
    // if (token) {
    //   fetchCategoryDate();
    // }
    // const fetchCategory = async () => {
    //   try {
    //     const response = await getMainCategory();
    //     setCategories(response);
    //   } catch (error) {
    //     console.error(error.response?.data ?? error);
    //   }
    // };
    // if (token) {
    //   fetchCategory();
    // }
    getMainCategory();
  }, []);

  const currentProducts = products.slice(firstIndex, lastIndex);
  const pagination = () => {
    let pages = [];

    for (let i = 1; i <= Math.ceil(products.length / productsPerPage); i++) {
      pages.push(i);
    }
    return pages;
  };
  const pages = pagination();

  return (
    <div className="cetegory-container">
      <div className="cetegory-banner">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQciuIUHqFel-U8hPcPBF-JZLRXuJ05pmIR1EsrxKIhIw&s=10"
          alt="banner-image "
          className="banner-img"
        />
      </div>
      <div className="cetegory-detail">
        <div className="list-menu">
          <div className="Heading">
            <h2>Filters</h2>
            <button>Clear All</button>
          </div>
          <div className="list">
            <h2>Cetegory</h2>
            {mainCategory.map((category) => (
              <label className="filter-option" key={category.category_id}>
                <input type="checkbox" />
                <span>{category.category_name}</span>
              </label>
            ))}
          </div>
          <div className="price-rang">
            <h2>Price Range</h2>
            <div className="price-input">
              <label className="price-filter">
                Min Price
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
              </label>
              <label className="price-filter">
                Max Price
                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(e.target.value);
                  }}
                />
              </label>
            </div>
          </div>
          <div className="list">
            <h2>Brand</h2>

            {brands.slice(0, 10).map((brand) => (
              <label className="filter-option" key={brand.id}>
                <input type="checkbox" />
                <span>{brand.name}</span>
                <span className="quantity">(20)</span>
              </label>
            ))}
          </div>
          <div className="list">
            <h2>Availability</h2>
            <label className="filter-option">
              <input type="checkbox" />
              <span>Available</span>
            </label>
            <label className="filter-option">
              <input type="checkbox" />
              <span>Not Available</span>
            </label>
          </div>
        </div>
        <div className="product-card ">
          <div className="product-heading">
            <h2>HeadPhone</h2>
            <span>(120 Products)</span>
          </div>
          <div className="cards-template">
            {currentProducts.map((product) => (
              <div
                className="cards"
                key={product.id}
                onClick={() =>
                  navigate(`/product/${product.id}/${product.name}`)
                }
              >
                <img src={product.image} alt="product img " />
                <span>{product.name}</span>
                <div className="price-tag">
                  <div className="discount-price">
                    <h2>₹{product.originalPrice}</h2>
                  </div>
                  <div className="original-price">
                    <h3>₹{product.discountedPrice}</h3>
                  </div>
                  <div className="discount">
                    <h3>%{product.discountPercentage} off</h3>
                  </div>
                </div>
                <button>Add to cart</button>
              </div>
            ))}
          </div>
          <div className="pagination">
            <button onClick={() => setCurrentPage(currentPage - 1)}>
              Previous
            </button>
            {pages.map((page) => {
              return (
                <button key={page} onClick={() => setCurrentPage(page)}>
                  {page}
                </button>
              );
            })}
            <button onClick={() => setCurrentPage(currentPage + 1)}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CetegoryPage;
