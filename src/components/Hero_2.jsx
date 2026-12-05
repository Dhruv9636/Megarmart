import React from "react";
import { Link } from "react-router-dom";

const Hero_2 = ({ productName, productImage, setAllProductsId }) => {
  const handleSelect = () => {
    localStorage.setItem("newItem", productName);
    setAllProductsId(localStorage.getItem("newItem"));
  };

  return (
    <div
      onClick={handleSelect}
      className="group flex cursor-pointer flex-col items-center justify-center transition duration-300 hover:scale-105"
    >
      <Link
        to="/Products"
        className="flex w-full flex-col items-center justify-center"
      >
        <div className="flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
          <img
            src={productImage}
            alt={productName}
            className="h-full w-full rounded-full border border-black/5 bg-black/5 object-cover transition duration-300 group-hover:border-brand-light group-hover:shadow-md"
          />
        </div>
        <p className="mt-2 w-full truncate text-center text-xs capitalize text-ink">
          {productName}
        </p>
      </Link>
    </div>
  );
};

export default Hero_2;
