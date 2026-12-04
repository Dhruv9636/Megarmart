import React from "react";
import { IndianRupee, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const AllCategoryProducts = ({ productMeImage, productName, productPrice, productDiscount, productSave, productId, setStoreItem }) => {

  const funck = (e) => {
    // setMobileId(phoneId);
    localStorage.setItem('storeItem', productId)
    const newCall = localStorage.getItem('storeItem')
    setStoreItem(newCall)
    // console.log(productId)
  };


  return (
    <div onClick={funck} className="phoneDetails">
      <Link to="/Details" className="HeroMeLink">
        <div className="phoneImage">
          <img src={productMeImage} alt="Mobile" className="phoneImg" />
        </div>
        <div className="phonePriseSection">
          <p className="phoneName align">{productName}</p>
          <div className="productMePriseVala">
            <p className="phonePriseSign align">
              <IndianRupee className="rupee" />
              {productPrice}
            </p>
            <p className="phonePriseSign wrong align">
              <span className="wrongRupee">₹ </span>
              {productDiscount}
            </p>
          </div>
          <p className="phonePrise phonePriseSign align">
            Save - <IndianRupee className="rupee" />
            {productSave}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default AllCategoryProducts;
