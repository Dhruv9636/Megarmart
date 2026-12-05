import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  List,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const CATEGORIES = [
  "All Categories",
  "Alexa Skills",
  "Amazon Devices",
  "Amazon Fashion",
  "Amazon Pharmacy",
  "Appliances",
  "Apps & Games",
  "Audible Audiobooks",
  "Baby",
  "Beauty",
  "Books",
  "Car & Motorbike",
  "Clothing & Accessories",
  "Collectibles",
  "Computers & Accessories",
  "Deals",
  "Electronics",
  "Furniture",
  "Garden & Outdoors",
  "Gift Cards",
  "Grocery & Gourmet Foods",
  "Health & Personal Care",
  "Home & Kitchen",
  "Industrial & Scientific",
  "Jewellery",
  "Kindle Store",
  "Luggage & Bags",
  "Luxury Beauty",
  "Movies & TV Shows",
  "MP3 Music",
  "Music",
  "Musical Instruments",
  "Office Products",
  "Pet Supplies",
  "Prime Video",
  "Shoes & Handbags",
  "Software",
  "Sports, Fitness & Outdoors",
  "Subscribe & Save",
  "Tools & Home Improvement",
  "Toys & Games",
  "Under ₹500",
  "Video Games",
  "Watches",
];

const Navbar = () => {
  const navigate = useNavigate();
  const { totalItems } = useCart();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");

  /* ---------- Search submit ---------- */
  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/Search?q=${encodeURIComponent(trimmed)}`);
    setIsDrawerOpen(false);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 flex w-full flex-wrap items-center justify-between gap-3 border-b border-black/5 bg-white px-4 py-2 sm:px-6 lg:px-10">
        {/* Left: hamburger + logo */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            aria-label="Open categories menu"
            onClick={() => setIsDrawerOpen(true)}
            className="rounded-md p-0.5 transition hover:bg-black/10"
          >
            <Menu className="h-[30px] w-[30px] rounded-md bg-black/5 p-[3px] text-brand-light" />
          </button>

          <Link to="/">
            <h2 className="cursor-pointer text-xl font-semibold text-brand-light sm:text-[25px]">
              MegaMart
            </h2>
          </Link>
        </div>

        {/* Right: search + account + cart */}
        <div className="flex w-full items-center justify-between gap-3 md:w-auto md:flex-1 md:justify-end md:gap-6 lg:max-w-[60%]">
          {/* Search form — Enter dabao ya icon click karo */}
          <form
            onSubmit={handleSearch}
            role="search"
            className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg bg-black/5 px-3 py-1 transition focus-within:ring-2 focus-within:ring-brand/30 md:flex-none md:px-[15px]"
          >
            <button
              type="submit"
              aria-label="Search products"
              className="shrink-0"
            >
              <Search className="h-5 w-5 text-brand-light transition hover:scale-110" />
            </button>

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="type here something..."
              aria-label="Search products"
              className="h-10 w-full min-w-0 appearance-none border-none bg-transparent text-sm outline-none md:w-[350px] [&::-webkit-search-cancel-button]:hidden"
            />

            {/* Clear button jab kuch type kiya ho */}
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="shrink-0 rounded-full p-0.5 text-black/40 transition hover:bg-black/10 hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <List className="hidden h-5 w-5 shrink-0 text-brand-light sm:block" />
            )}
          </form>

          {/* Account + Cart */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link to="/logIn">
              <button
                type="button"
                className="flex items-center justify-center gap-1.5 text-[13px] font-semibold text-ink transition hover:text-brand sm:text-sm"
              >
                <User className="h-5 w-5 text-brand-light" />
                <span className="hidden sm:inline">Sign Up/Sign In</span>
              </button>
            </Link>

            <p className="hidden text-lg text-black/30 sm:block">|</p>

            {/* Cart with live badge */}
            <Link
              to="/Cart"
              className="flex items-center justify-center gap-1.5 text-[13px] font-semibold text-ink transition hover:text-brand sm:text-sm"
            >
              <span className="relative">
                <ShoppingCart className="h-5 w-5 text-brand-light" />
                {totalItems > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-orange-600 px-1 text-[10px] font-bold leading-none text-white">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </span>
              <span className="hidden sm:inline">Cart</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE DRAWER ================= */}
      <div
        onClick={() => setIsDrawerOpen(false)}
        className={`fixed inset-0 z-[90] bg-black/40 transition-opacity duration-300 lg:hidden ${
          isDrawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-[100] flex w-[250px] flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          isDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex w-full items-center justify-between border-b border-black/5 px-5 py-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-black/60">
            Categories
          </p>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-md p-1 text-xl font-semibold leading-none transition hover:bg-black/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="no-scrollbar flex-1 overflow-y-auto py-2">
          {CATEGORIES.map((category) => (
            <p
              key={category}
              onClick={() => setIsDrawerOpen(false)}
              className="cursor-pointer px-5 py-2 text-sm text-black/80 transition hover:bg-brand/10 hover:text-brand"
            >
              {category}
            </p>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
