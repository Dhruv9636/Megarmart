import React from "react";
import { Link } from "react-router-dom";

const Hero_3 = ({
  essentialImage,
  setMobileId,
  essentialName,
  essentialId,
  setStoreItem,
}) => {
  const handleSelect = () => {
    setMobileId(essentialId);
    localStorage.setItem("storeItem", essentialId);
    setStoreItem(localStorage.getItem("storeItem"));
  };

  return (
    <div
      onClick={handleSelect}
      className="group flex cursor-pointer flex-col items-center justify-center"
    >
      <Link
        to="/Details"
        className="flex h-full w-full flex-col items-center justify-center"
      >
        <div className="flex h-24 w-full border border-black/5 items-center justify-center rounded-lg bg-black/5 p-2 transition duration-300 group-hover:scale-[1.04] group-hover:border group-hover:border-brand-light group-hover:shadow-md sm:h-28">
          <img
            src={essentialImage}
            alt={essentialName}
            className="h-[70%] w-[70%] object-contain"
          />
        </div>

        <div className="flex w-full flex-col items-center justify-center pt-1.5">
          <p className="w-full truncate text-center text-[10px] font-medium text-black/50">
            {essentialName}
          </p>
          <p className="w-full text-center text-sm font-medium text-ink sm:text-[15px]">
            UP to 50% OFF
          </p>
        </div>
      </Link>
    </div>
  );
};

export default Hero_3;
