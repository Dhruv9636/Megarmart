import React from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";

const LoginPages = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-[999] flex h-full w-full items-start justify-center overflow-y-auto bg-white/80 px-4 py-6 backdrop-blur-sm animate-[fadeIn_0.25s_ease-out]">
      <div className="w-full max-w-[380px] animate-[popup_0.3s_linear_1]">
        {/* Close */}
        <div className="mb-2 flex w-full justify-end">
          <button
            type="button"
            aria-label="Close login"
            onClick={() => navigate(-1)}
            className="rounded-full p-2 text-xl font-semibold leading-none text-black/60 transition hover:bg-black/5 hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Card */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full flex-col items-center justify-center gap-4 rounded-3xl bg-white px-6 py-8 shadow-[0_0_10px_rgba(0,0,0,0.3)]"
        >
          <h1 className="text-center text-2xl font-bold text-ink sm:text-3xl">
            Log In
          </h1>

          <input
            type="text"
            placeholder="Gmail Or Mobile"
            required
            className="h-12 w-full rounded-md border border-black/30 px-3 text-sm shadow-[0_0_4px_rgba(0,0,0,0.15)] outline-none transition focus:border-brand focus:shadow-[0_0_0_3px_rgba(0,142,204,0.15)]"
          />

          <input
            type="password"
            placeholder="Create a Password"
            required
            className="h-12 w-full rounded-md border border-black/30 px-3 text-sm shadow-[0_0_4px_rgba(0,0,0,0.15)] outline-none transition focus:border-brand focus:shadow-[0_0_0_3px_rgba(0,142,204,0.15)]"
          />

          <div className="flex w-full items-center justify-start gap-2.5">
            <input
              type="checkbox"
              id="agree"
              required
              className="h-4 w-4 cursor-pointer accent-brand"
            />
            <label
              htmlFor="agree"
              className="cursor-pointer text-[13px] text-black/70"
            >
              I agree to the terms and conditions
            </label>
          </div>

          <button
            type="submit"
            className="h-12 w-full rounded-md bg-brand text-lg font-semibold text-white transition duration-300 hover:bg-[#007cb4] active:scale-95"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPages;
