import React, { useEffect, useState } from "react";
import { IndianRupee, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const ExtraProdcts = ({
  Phonekey,
  mobileImage,
  mobileName,
  mobilePrice,
  mobileDiscount,
  mobileId,
  setStoreItem,
  setMobileId
}) => {
  const update = (e) => {
    // mobileId(Phonekey);
    // localStorage.setItem("storeItem", Phonekey);
    // const newCall = localStorage.getItem("storeItem");
    // setStoreItem(newCall);
    setMobileId(Phonekey)
    console.log(Phonekey)
  };

  return (
    <div className="phoneDetails" onClick={update}>
      <div className="phoneImage">
        <img src={mobileImage} alt="Mobile" className="phoneImg" />
      </div>
      <div className="phonePriseSection">
        <p className="phoneName align">{mobileName}</p>
        <div className="phonePriseVala">
          <p className="phonePriseSign align">
            <IndianRupee className="rupee" />
            {mobilePrice}
          </p>
          <p className="phonePriseSign wrong align">
            <span className="phonewrongRupee">₹ </span>
            {mobileDiscount}
          </p>
        </div>
        <p className="phonePrise phonePriseSign align">
          Save - <IndianRupee className="rupee" />
          {mobileDiscount}
        </p>
      </div>
    </div>
  );
};

export default ExtraProdcts;
