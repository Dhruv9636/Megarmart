import React from "react";
import { IndianRupee } from "lucide-react";
import { Link } from "react-router-dom";

const AllCategoryProducts = ({
  productMeImage,
  productName,
  productPrice,
  productDiscount,
  productSave,
  productId,
  setStoreItem,
}) => {
  const handleSelect = () => {
    localStorage.setItem("storeItem", productId);
    setStoreItem(localStorage.getItem("storeItem"));
  };

  return (
    <div
      onClick={handleSelect}
      className="group cursor-pointer rounded-lg border border-black/5 bg-white transition duration-300 hover:-translate-y-0.5 hover:border-brand-light hover:shadow-lg"
    >
      <Link to="/Details" className="flex h-full w-full flex-col">
        <div className="flex h-32 w-full items-center justify-center rounded-lg bg-black/5 p-3 sm:h-36">
          <img
            src={productMeImage}
            alt={productName}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-1 px-2 pb-2 pt-2">
          <p className="w-full truncate px-1 text-xs font-medium text-ink">
            {productName}
          </p>

          <div className="flex w-full items-center justify-between px-1">
            <p className="flex items-center text-xs font-semibold text-ink">
              <IndianRupee className="mr-0.5 h-3.5 w-3.5" />
              {productPrice}
            </p>
            <p className="flex items-center text-xs text-[#686868] line-through">
              <span className="mr-0.5 text-[15px] font-medium">₹</span>
              {productDiscount}
            </p>
          </div>

          <p className="mt-1 flex w-full items-center gap-0.5 border-t border-black/5 px-1 pt-1 text-xs font-semibold text-green-600">
            Save - <IndianRupee className="h-3.5 w-3.5" />
            {productSave}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default AllCategoryProducts;
