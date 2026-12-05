import React from "react";
import { IndianRupee } from "lucide-react";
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
  const handleSelect = () => {
    localStorage.setItem("storeItem", productKiId);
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
            alt={ProductKaName}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-1 px-2 pb-2 pt-2">
          <p className="line-clamp-2-safe w-full px-1 text-xs font-medium leading-snug text-ink">
            {ProductKaName}
          </p>

          <div className="flex w-full items-center justify-between px-1">
            <p className="flex items-center text-xs font-semibold text-ink">
              <IndianRupee className="mr-0.5 h-3.5 w-3.5" />
              {productKaPrice}
            </p>
            <p className="flex items-center text-xs text-[#686868] line-through">
              <span className="mr-0.5 text-[15px] font-medium">₹</span>
              {productKiChhoot}
            </p>
          </div>

          <p className="mt-1 flex w-full items-center gap-0.5 border-t border-black/5 px-1 pt-1 text-xs font-semibold text-green-600">
            Save - <IndianRupee className="h-3.5 w-3.5" />
            {productMeSave}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default AllProducts;
