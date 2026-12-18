import { useNavigate } from "react-router-dom";
import "./cetegory.css";
import { useState, useEffect } from "react";

// import { useProducts } from "../contextAPI/contextAPI";
import { useCategories } from "../ContextAPI/categoryContext";
import { useProducts } from "../ContextAPI/productContex";
import { categories } from "../ContextAPI/contextAPI";

function CetegoryPage() {
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_BACKEND_API_URL;

  const token = localStorage.getItem("user");

  const { getMainCategory, mainCategory } = useCategories();
  const { products, getProduct, getProductByCategory } = useProducts();

  const [minPrice, setMinPrice] = useState("0");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // display product
  const [displayProduct, setDisplayProduct] = useState([]);
  const productsPerPage = 20;
  const [currentPage, setCurrentPage] = useState(1);
  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;

  useEffect(() => {
    getMainCategory();
  }, []);

  useEffect(() => {
    getProduct();
  }, []);

  useEffect(() => {
    const featureProduct = products.filter((index) => index.is_featured === 1);

    setDisplayProduct(featureProduct);
  }, [products]);

  const categoryFilterHandle = (categoryId) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      }
      return [...prev, categoryId];
    });
  };

  const fetchFliterProduct = async (selectedCategories) => {
    const product = await getProductByCategory(selectedCategories);

    setDisplayProduct(product);
    console.log(product);
  };

  const clearFilterHandle = async () => {
    setSelectedCategories([]);
    const featureProduct = products.filter((index) => index.is_featured === 1);
    setDisplayProduct(featureProduct);
    setCurrentPage(1);
  };

  const currentProducts = displayProduct.slice(firstIndex, lastIndex);
  const pagination = () => {
    let pages = [];

    for (
      let i = 1;
      i <= Math.ceil(displayProduct.length / productsPerPage);
      i++
    ) {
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
            <button onClick={clearFilterHandle}>Clear All</button>
          </div>
          <div className="list">
            <h2>Cetegory</h2>
            <span>
              <button onClick={() => fetchFliterProduct(selectedCategories)}>
                Apply
              </button>
            </span>
            {mainCategory.map((category) => (
              <label className="filter-option" key={category.category_id}>
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.category_id)}
                  onChange={() => categoryFilterHandle(category.category_id)}
                />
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

            {/* {brands.slice(0, 10).map((brand) => (
              <label className="filter-option" key={brand.id}>
                <input type="checkbox" />
                <span>{brand.name}</span>
                <span className="quantity">(20)</span>
              </label>
            ))} */}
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
                // key={product_id}
                onClick={() =>
                  navigate(
                    `/product/${product.product_id}/${product.product_name}`,
                  )
                }
              >
                <img alt="product img " />
                <span>{product.product_name}</span>
                <div className="price-tag">
                  <div className="discount-price">
                    <h2>₹{product.discount_price}</h2>
                  </div>
                  <div>
                    <div className="original-price">
                      <h3>₹{product.orignal_price}</h3>
                    </div>
                    <div className="discount">
                      <h3>%{product.discount_percentage} off</h3>
                    </div>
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
