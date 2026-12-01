import React, { useState } from "react";
import { Link } from "react-router-dom";

const Hero_2 = ({ productName, productImage, productId, setAllProductsId }) => {
  const funkcsk = (e) => {
    // setAllProductsId(productId)
    
    localStorage.setItem('newItem', productName)
    let ItemsIn = localStorage.getItem('newItem')
    setAllProductsId(ItemsIn)
    // console.log(ItemsIn)
    // console.log(productId)
  };
  return (
    
      <div className="ProductDetails" onClick={funkcsk}>
        <Link to="/Products" className="ProductDetailsFirSe">
      <div className="productImage">
        <img src={productImage} className="productImg" />
      </div>
     <p className="productName">{productName}</p>
     </ Link> 
   </div>
      
  );
};

export default Hero_2;
