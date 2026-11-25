import React, { useState, useEffect } from "react";
import { IndianRupee, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = ({
  phoneName,
  phoneId,
  phonePrice,
  phoneImage,
  phoneSave,
  phoneDiscount,
  mobileId,
  setMobileId,
  setStoreItem
}) => {
  const funck = (e) => {
    setMobileId(phoneId);
    // localStorage.setItem('storeItem', phoneId)
    // const newCall = localStorage.getItem('storeItem')
    // setStoreItem(newCall)
    console.log(phoneId)
  };





  return (
    <div onClick={funck} className="phoneDetails">
      <Link to="/Details" className="HeroMeLink">
        <div className="phoneImage">
          <img src={phoneImage} alt="Mobile" className="phoneImg" />
        </div>
        <div className="phonePriseSection">
          <p className="phoneName align">{phoneName}</p>
          <div className="phonePriseVala">
            <p className="phonePriseSign align">
              <IndianRupee className="rupee" />
              {phonePrice}
            </p>
            <p className="phonePriseSign wrong align">
              <span className="wrongRupee">₹ </span>
              {phoneDiscount}
            </p>
          </div>
          <p className="phonePrise phonePriseSign align">
            Save - <IndianRupee className="rupee" />
            {phoneSave}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default Hero;
