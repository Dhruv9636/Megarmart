import React, { useEffect, useState } from "react";
import { ChevronRight, Star, ShieldCheck, Package, Check } from "lucide-react";
import ExtraProdcts from "./ExtraProdcts";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const SeenProduct = ({ mobileId, storeItem, setStoreItem, setMobileId }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState({});
  const [imgUrl, setImgUrl] = useState();
  const [phoneKiDetails, setPhoneKiDetails] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getData = async () => {
    try {
      setIsLoading(true);
      const Result = await fetch(`https://dummyjson.com/products/${storeItem}`);
      const data = await Result.json();

      const response = await fetch(
        `https://dummyjson.com/products/category/${data.category}`
      );
      const responseData = await response.json();

      setProduct({
        firstImg: data.images[0],
        secondImg: data.images[1],
        thirdImg: data.images[2],
        price: data.price,
        discountPrice: data.discountPercentage,
        rating: data.rating?.toFixed(1),
        phoneKaName: data.title,
        phoneKaBrand: data.brand,
        availabilityStatus: data.availabilityStatus,
        description: data.description,
        height: data.dimensions?.height,
        width: data.dimensions?.width,
        depth: data.dimensions?.depth,
        weight: data.weight,
        stock: data.stock,
        warrunty: data.warrantyInformation,
        category: data.category,
      });

      setPhoneKiDetails(responseData.products);
      setImgUrl(data.images[0]);
    } catch (err) {
      console.error("Product fetch failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storeItem, mobileId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [storeItem, mobileId]);

  const thumbnails = [product.firstImg, product.secondImg, product.thirdImg].filter(
    Boolean
  );

  /* ---------- cart payload ---------- */
  const cartPayload = {
    id: Number(storeItem) || product.phoneKaName,
    title: product.phoneKaName,
    image: product.firstImg,
    price: Math.floor((product.price || 0) * 93.77),
    originalPrice: Math.floor(
      ((product.discountPrice || 0) + (product.price || 0)) * 93.77
    ),
    brand: product.phoneKaBrand,
  };

  const handleAddToCart = () => {
    addToCart(cartPayload, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const handleBuyNow = () => {
    addToCart(cartPayload, quantity);
    navigate("/Cart");
  };

  return (
    <div className="w-full bg-white pb-10 animate-[popup_0.3s_linear_1]">
      {/* ================= MAIN PDP ================= */}
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:gap-8 lg:px-8">
        {/* ---------- Main image (mobile: top, desktop: middle) ---------- */}
        <div className="order-1 flex w-full items-center justify-center rounded-xl bg-white lg:order-2 lg:w-[52%]">
          <div className="flex aspect-square w-full max-w-[520px] items-center justify-center p-4">
            {imgUrl ? (
              <img
                key={imgUrl}
                src={imgUrl}
                alt={product.phoneKaName}
                className="h-full w-full object-contain animate-[imageAppear_0.35s_ease]"
              />
            ) : (
              <div className="h-11 w-11 animate-spin rounded-full border-4 border-neutral-200 border-t-brand" />
            )}
          </div>
        </div>

        {/* ---------- Thumbnails (mobile: row below image, desktop: left column) ---------- */}
        <div className="order-2 flex w-full flex-row gap-3 lg:order-1 lg:w-[10%] lg:flex-col">
          {thumbnails.length > 0
            ? thumbnails.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onMouseEnter={() => setImgUrl(img)}
                  onClick={() => setImgUrl(img)}
                  className={`flex aspect-square w-1/3 items-center justify-center overflow-hidden rounded-lg border bg-black/5 p-1 transition duration-300 hover:scale-95 hover:border-brand hover:shadow-md lg:w-full ${
                    imgUrl === img ? "border-brand" : "border-black/10"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.phoneKaName} view ${i + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))
            : null}
        </div>

        {/* ---------- Details ---------- */}
        <div className="order-3 w-full lg:w-[38%]">
          {/* Brand + rating */}
          <div className="flex items-center justify-between gap-2 px-1">
            <p className="rounded-2xl bg-black/[0.08] px-2 py-1 text-xs font-medium text-brand">
              {product.phoneKaBrand || product.category || "MegaMart"}
            </p>
            <p className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {product.rating}
              <span className="font-medium text-black/30">
                ({Math.floor(product.price) || 0})
              </span>
            </p>
          </div>

          {/* Title */}
          <h1 className="mt-2 w-full px-1 text-xl font-extrabold leading-snug text-ink sm:text-2xl lg:text-[28px]">
            {product.phoneKaName || "Loading product..."}
          </h1>

          {/* Price row */}
          <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1 px-1">
            <p className="text-2xl font-extrabold text-ink sm:text-3xl">
              ₹{Math.floor((product.price || 0) * 93.77)}
            </p>
            <p className="text-base text-black/30 line-through sm:text-lg">
              ₹{Math.floor(((product.discountPrice || 0) + (product.price || 0)) * 93.77)}
            </p>
            <p className="text-sm font-medium text-green-600">
              {product.availabilityStatus}
            </p>
          </div>

          {/* Description */}
          <p className="mt-3 w-full px-1 text-sm leading-relaxed text-black/80">
            {product.description}
          </p>

          {/* Color choose */}
          <div className="mt-5 w-full px-1">
            <p className="flex w-full items-center gap-1 text-sm font-semibold text-brand underline decoration-brand">
              choose a color
              <ChevronRight className="h-4 w-5" />
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2.5">
              {["White", "Red", "Black"].map((color) => (
                <button
                  key={color}
                  type="button"
                  className="rounded-full bg-black/20 px-4 py-1 text-sm font-semibold text-brand transition duration-300 hover:bg-brand hover:text-white focus:bg-brand focus:text-white"
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Warranty / specs */}
          <div className="mt-4 space-y-1.5 px-1">
            <p className="flex items-center gap-1.5 text-sm font-medium text-brand">
              <ShieldCheck className="h-4 w-4" />
              {product.warrunty}
            </p>
            <p className="text-sm font-medium text-brand">
              Height: {product.height}" Width: {product.width}"
            </p>
            <p className="text-sm font-medium text-brand">
              Weight: {Math.round((product.weight || 0) * 31)}g Depth: {product.depth}"
            </p>
            <p className="flex items-center gap-1.5 text-sm font-medium text-orange-600">
              <Package className="h-4 w-4" />
              {product.stock} Left only
            </p>
          </div>

          {/* Quantity + CTA */}
          <div className="mt-5 flex w-full flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex w-fit items-center justify-center gap-5 rounded-lg border border-black/20 px-5 py-1.5 text-lg">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                className="text-2xl font-medium leading-none transition active:scale-90"
              >
                −
              </button>
              <p className="min-w-6 text-center font-medium">{quantity}</p>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity(quantity + 1)}
                className="text-2xl font-medium leading-none transition active:scale-90"
              >
                +
              </button>
            </div>

            <div className="flex flex-1 gap-3 sm:max-w-[340px]">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-white transition duration-300 active:scale-95 sm:text-base ${
                  justAdded
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-orange-600 hover:bg-orange-700"
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" /> Added
                  </>
                ) : (
                  "Add To Cart"
                )}
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex-1 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white transition duration-300 hover:bg-[#007cb4] active:scale-95 sm:text-base"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SIMILAR PRODUCTS ================= */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <hr className="my-6 border-black/10" />

        <h3 className="flex w-full cursor-pointer items-center gap-1 text-lg font-semibold text-brand underline decoration-brand sm:text-xl">
          Similar Products
          <ChevronRight className="mt-1 h-5 w-5" />
        </h3>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {phoneKiDetails.map((phone) => (
            <ExtraProdcts
              key={phone.id}
              Phonekey={phone.id}
              mobileImage={phone.images[0]}
              mobileName={phone.title.split(" ").slice(0, 2).join(" ")}
              mobilePrice={phone.price}
              mobileDiscount={phone.discountPercentage}
              mobileId={mobileId}
              setStoreItem={setStoreItem}
              storeItem={storeItem}
              setMobileId={setMobileId}
            />
          ))}
        </div>

        <div className="mt-8 flex w-full items-center justify-center">
          <button
            type="button"
            onClick={() => {
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#007cb4] active:scale-95 sm:text-base"
          >
            Go To Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeenProduct;
