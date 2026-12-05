import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  IndianRupee,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
    totalSavings,
  } = useCart();

  const delivery = subtotal > 0 && subtotal < 500 ? 49 : 0;
  const total = subtotal + delivery;

  /* ---------------- Empty cart ---------------- */
  if (cart.length === 0) {
    return (
      <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-black/5">
          <ShoppingBag className="h-11 w-11 text-black/25" />
        </div>
        <h1 className="text-xl font-bold text-ink sm:text-2xl">
          Aapka cart khaali hai
        </h1>
        <p className="max-w-sm text-sm text-black/50">
          Koi product dekho aur "Add To Cart" dabao — phir wo yahan aa jayega.
        </p>
        <Link
          to="/"
          className="mt-1 flex items-center gap-1.5 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#007cb4]"
        >
          Shopping Shuru Karo
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  /* ---------------- Cart with items ---------------- */
  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-black/10 pb-3">
          <h1 className="text-xl font-bold text-ink sm:text-2xl">
            My Cart{" "}
            <span className="text-sm font-medium text-black/50">
              ({totalItems} item{totalItems !== 1 ? "s" : ""})
            </span>
          </h1>

          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium text-red-600 underline-offset-2 transition hover:underline"
          >
            Clear all
          </button>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* ============ Items list ============ */}
          <div className="flex w-full flex-col gap-3 lg:w-[68%]">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex w-full gap-3 rounded-lg border border-black/10 bg-white p-3 transition hover:border-brand/40 hover:shadow-sm sm:gap-4 sm:p-4"
              >
                {/* Image */}
                <Link
                  to="/Details"
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-black/5 p-2 sm:h-24 sm:w-24"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </Link>

                {/* Details */}
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      {item.brand && (
                        <p className="mb-0.5 text-[11px] font-medium uppercase tracking-wide text-brand">
                          {item.brand}
                        </p>
                      )}
                      <p className="line-clamp-2-safe text-sm font-medium leading-snug text-ink">
                        {item.title}
                      </p>
                    </div>

                    {/* REMOVE BUTTON */}
                    <button
                      type="button"
                      aria-label={`Remove ${item.title} from cart`}
                      onClick={() => removeFromCart(item.id)}
                      className="shrink-0 rounded-md p-1.5 text-black/40 transition hover:bg-red-50 hover:text-red-600 active:scale-90"
                    >
                      <Trash2 className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                    </button>
                  </div>

                  {/* Price + qty row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <p className="flex items-center text-base font-bold text-ink sm:text-lg">
                        <IndianRupee className="mr-0.5 h-4 w-4" />
                        {item.price * item.quantity}
                      </p>
                      {item.originalPrice &&
                        item.originalPrice > item.price && (
                          <p className="text-xs text-black/35 line-through sm:text-sm">
                            ₹{item.originalPrice * item.quantity}
                          </p>
                        )}
                    </div>

                    {/* Quantity control */}
                    <div className="flex items-center gap-3 rounded-lg border border-black/20 px-2.5 py-1">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="text-black/60 transition hover:text-brand active:scale-90"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <p className="min-w-5 text-center text-sm font-semibold">
                        {item.quantity}
                      </p>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="text-black/60 transition hover:text-brand active:scale-90"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ============ Price summary ============ */}
          <aside className="w-full lg:sticky lg:top-24 lg:w-[32%]">
            <div className="rounded-lg border border-black/10 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="mb-3 border-b border-black/10 pb-2 text-sm font-bold uppercase tracking-wide text-black/60">
                Price Details
              </h2>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-black/70">
                  <span>Price ({totalItems} item)</span>
                  <span className="flex items-center font-medium text-ink">
                    <IndianRupee className="h-3.5 w-3.5" />
                    {subtotal}
                  </span>
                </div>

                <div className="flex justify-between text-black/70">
                  <span>Delivery</span>
                  <span className="font-medium text-ink">
                    {delivery === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `₹${delivery}`
                    )}
                  </span>
                </div>

                <div className="mt-2 flex justify-between border-t border-dashed border-black/15 pt-2.5 text-base font-bold text-ink">
                  <span>Total Amount</span>
                  <span className="flex items-center">
                    <IndianRupee className="h-4 w-4" />
                    {total}
                  </span>
                </div>
              </div>

              {totalSavings > 0 && (
                <p className="mt-2 rounded bg-green-50 px-2 py-1.5 text-xs font-medium text-green-700">
                  Aap is order par ₹{totalSavings} bacha rahe ho 🎉
                </p>
              )}

              <button
                type="button"
                onClick={() => navigate("/")}
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg bg-orange-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 active:scale-[0.98]"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="mt-3 space-y-1.5 text-[11px] text-black/50">
                <p className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-green-600" />
                  Safe & secure payments
                </p>
                <p className="flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-brand" />
                  ₹500 se zyada par free delivery
                </p>
              </div>
            </div>

            <Link
              to="/"
              className="mt-3 block text-center text-xs font-medium text-brand transition hover:underline"
            >
              ← Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
