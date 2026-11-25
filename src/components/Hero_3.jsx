import React from "react";
import { Link } from "react-router-dom";

const Hero_3 = ({ essentialImage,setMobileId, essentialName, essentialId, setStoreItemItem, storeItem, setStoreItem }) => {
    const funck = (e) => {
    setMobileId(essentialId);
    localStorage.setItem('storeItem', essentialId)
    const newCall = localStorage.getItem('storeItem')
    setStoreItem(newCall)
    // console.log(essentialId)
  };


  return (
    <div className="essentialDetails" onClick={funck}>
          <Link to="/Details" className="HeroMeLink">
      <div className="essentialImage">
        <img src={essentialImage} className="essentialImg" />
      </div>
      <div className="info">
        <p className="essentialName">{essentialName}</p>
        <p className="essentialDiscount">UP to 50% OFF</p>
      </div>
            </Link>
    </div>
  );
};

export default Hero_3;
