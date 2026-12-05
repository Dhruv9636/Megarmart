import React from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSectionNavbar = ({
  text,
  blueText,
  page,
  setSabhiProductsDetails,
  came,
  setAllProductsId,
}) => {
  const handleViewAll = () => {
    if (setSabhiProductsDetails) setSabhiProductsDetails("king");
    if (came) {
      localStorage.setItem("newItem", came);
      setAllProductsId(localStorage.getItem("newItem"));
    }
  };

  return (
    <nav className="flex w-full items-end justify-between border-b border-black/30 pb-0">
      <p className="border-b-2 border-brand-light pb-1 text-sm font-semibold text-ink sm:text-base">
        {text} <span className="text-brand-light">{blueText}</span>
      </p>

      <Link
        to={page}
        className="flex items-center justify-center text-ink no-underline"
      >
        <button
          type="button"
          onClick={handleViewAll}
          className="flex items-center justify-center pb-1.5 text-[11px] font-medium transition hover:text-brand sm:text-xs"
        >
          View All
          <ChevronRight className="h-4 w-4 text-brand-light" />
        </button>
      </Link>
    </nav>
  );
};

export default HeroSectionNavbar;
