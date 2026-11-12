import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./product.css";
import { useProducts } from "../contextAPI/contextAPI";

function productPage() {
  const { products } = useProducts();
  const { id, name } = useParams();

  const [productDetail, setProductDetail] = useState("");
  useEffect(() => {
    const selectedProduct = products.find((item) => item.id === Number(id));

    setProductDetail(selectedProduct);
  }, [products, id]);

  return (
    <>
      <div className="main-container">
        <div className="bread-crumb">electronics - Home audio - speakers </div>
        <div className="ppd">
          <div className="leftCol">
            <div className="small-img">
              <div className="simg-card"></div>
              <div className="simg-card"></div>
              <div className="simg-card"></div>
              <div className="simg-card"></div>
              <div className="simg-card">see All</div>
            </div>
            <div className="big-img">
              <img src={productDetail.image} />
            </div>
          </div>
          <div className="centerCol">
            <div className="product-name">
              <h2>{productDetail.name}</h2>
            </div>
            <div className="discp">
              <h3>{productDetail.description}</h3>
            </div>
            <div className="rating"></div>
          </div>
          <div className="rightCol"></div>
        </div>
      </div>
    </>
  );
}

export default productPage;
