import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { SearchX, Loader2, IndianRupee, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    let cancelled = false;

    const search = async () => {
      try {
        setIsLoading(true);
        setError("");
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(
            query
          )}&limit=0`
        );
        if (!res.ok) throw new Error("Search failed");
        const data = await res.json();
        if (!cancelled) setResults(data.products || []);
      } catch (err) {
        if (!cancelled) setError("Kuch galat ho gaya. Dobara try karo.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    search();
    window.scrollTo({ top: 0, behavior: "smooth" });

    return () => {
      cancelled = true;
    };
  }, [query]);

  /* ---------------- Loading ---------------- */
  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-3">
        <Loader2 className="h-9 w-9 animate-spin text-brand" />
        <p className="text-sm text-black/50">"{query}" search ho raha hai...</p>
      </div>
    );
  }

  /* ---------------- Error ---------------- */
  if (error) {
    return (
      <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-2 px-4 text-center">
        <SearchX className="h-12 w-12 text-black/20" />
        <p className="text-base font-semibold text-ink">{error}</p>
      </div>
    );
  }

  /* ---------------- Empty ---------------- */
  if (results.length === 0) {
    return (
      <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-3 px-4 text-center">
        <SearchX className="h-14 w-14 text-black/20" />
        <h2 className="text-lg font-bold text-ink sm:text-xl">
          "{query}" ke liye kuch nahi mila
        </h2>
        <p className="max-w-md text-sm text-black/50">
          Spelling check karo ya koi doosra keyword try karo — jaise "phone",
          "shirt", "beauty" ya "furniture".
        </p>
        <Link
          to="/"
          className="mt-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#007cb4]"
        >
          Go To Home
        </Link>
      </div>
    );
  }

  /* ---------------- Results ---------------- */
  return (
    <div className="w-full px-4 py-5 sm:px-6 lg:px-10">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-base font-semibold text-ink sm:text-lg">
          Results for <span className="text-brand">"{query}"</span>
        </h1>
        <p className="text-xs text-black/50 sm:text-sm">
          {results.length} product{results.length !== 1 ? "s" : ""} found
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {results.map((product) => {
          const price = Math.floor(product.price * 93.77);
          const originalPrice = Math.floor(
            (product.price + product.discountPercentage) * 93.77
          );

          return (
            <div
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-black/5 bg-white transition duration-300 hover:-translate-y-0.5 hover:border-brand-light hover:shadow-lg"
            >
              <Link to="/Details" className="flex flex-col">
                <div className="flex h-32 w-full items-center justify-center bg-black/5 p-3 sm:h-36">
                  <img
                    src={product.images?.[0]}
                    alt={product.title}
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-1 px-2 pt-2">
                  <p className="line-clamp-2-safe w-full px-1 text-xs font-medium leading-snug text-ink">
                    {product.title}
                  </p>

                  <div className="flex w-full items-center justify-between px-1">
                    <p className="flex items-center text-xs font-semibold text-ink">
                      <IndianRupee className="mr-0.5 h-3.5 w-3.5" />
                      {price}
                    </p>
                    <p className="flex items-center text-xs text-[#686868] line-through">
                      <span className="mr-0.5 text-[15px] font-medium">₹</span>
                      {originalPrice}
                    </p>
                  </div>

                  <p className="flex items-center gap-1 px-1 text-[11px] text-black/50">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {product.rating?.toFixed(1)} ·{" "}
                    <span className="capitalize">{product.category}</span>
                  </p>
                </div>
              </Link>

              <button
                type="button"
                onClick={() =>
                  addToCart({
                    id: product.id,
                    title: product.title,
                    image: product.images?.[0],
                    price,
                    originalPrice,
                    brand: product.brand,
                  })
                }
                className="mx-2 mb-2 mt-2 rounded-md bg-orange-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-orange-700 active:scale-95 sm:text-xs"
              >
                Add To Cart
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SearchResults;
