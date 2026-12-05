import React from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const Dropdowns = ({ came, setAllProductsId }) => {
  const handleSelect = () => {
    localStorage.setItem("newItem", came);
    setAllProductsId(localStorage.getItem("newItem"));
  };

  return (
    <div onClick={handleSelect} className="shrink-0">
      <Link to="/Products" className="block h-full w-full">
        <button
          type="button"
          className="flex items-center justify-center gap-0.5 whitespace-nowrap rounded-full bg-black/5 px-2.5 py-1 text-[10px] font-medium text-brand transition duration-300 hover:bg-brand hover:text-white focus:bg-brand focus:text-white sm:px-3 sm:text-[11px]"
        >
          {came}
          <ChevronDown className="h-2.5 w-2.5" />
        </button>
      </Link>
    </div>
  );
};

export default Dropdowns;
