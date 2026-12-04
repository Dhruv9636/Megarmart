import React, { useState } from "react";
import { IndianRupee, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const AllProducts = ({
  productKiId,
  productMeImage,
  ProductKaName,
  productKaPrice,
  productKiChhoot,
  productMeSave,
  setStoreItem,
}) => {
  const funk = () => {
    // console.log(productKiId);
    localStorage.setItem("storeItem", productKiId);
    setStoreItem(localStorage.getItem("storeItem"));
  };

  return (
    <div className="phoneKiAllDetails" onClick={funk}>
      <Link to="/Details" className="juphoneKiAllDetails">
        <div className="androidImage">
          <img src={productMeImage} alt="Mobile" className="androidImg" />
        </div>
        <div className="androidPriseSection">
          <p className="androidName align">{ProductKaName}</p>
          <div className="androidPriseValaIn">
            <p className="androidPriseSign acurate align">
              <IndianRupee className="rupee" />
              {productKaPrice}
            </p>
            <p className="androidPriseSign wrong align">
              <span className="phonewrongRupee">₹ </span>
              {productKiChhoot}
            </p>
          </div>
          <p className="androidPrise androidPriseSign align">
            Save - <IndianRupee className="rupee" />
            {productMeSave}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default AllProducts;
