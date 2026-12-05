import React from "react";

const POPULAR = [
  "Staples",
  "Beverages",
  "Personal Care",
  "Home Care",
  "Baby Care",
  "Vegetables & Fruits",
  "Snacks & Foods",
  "Dairy & Bakery",
];

const SERVICES = [
  "About Us",
  "Terms & Conditions",
  "FAQ",
  "Privacy Policy",
  "E-waste Policy",
  "Cancellation & Return Policy",
];

const Footer = () => {
  return (
    <footer className="w-full bg-brand px-5 pb-5 pt-10 text-white sm:px-8 sm:pt-14 lg:px-10">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 lg:flex-row lg:flex-wrap lg:gap-10">
        {/* ---------- Column 1: Brand & Contact ---------- */}
        <div className="min-w-0 flex-1 lg:min-w-[250px]">
          <h1 className="mb-6 text-3xl font-bold sm:text-4xl">MegaMart</h1>

          <div className="mb-7">
            <h3 className="mb-3.5 text-base font-semibold">Contact Us</h3>

            <div className="mb-3.5 flex items-center gap-3">
              <span className="text-xl opacity-90">💬</span>
              <div className="flex flex-col">
                <span className="text-[13px] opacity-80">WhatsApp</span>
                <a
                  href="tel:+12029182132"
                  className="text-sm font-medium text-white no-underline hover:underline"
                >
                  +1 202-918-2132
                </a>
              </div>
            </div>

            <div className="mb-3.5 flex items-center gap-3">
              <span className="text-xl opacity-90">📞</span>
              <div className="flex flex-col">
                <span className="text-[13px] opacity-80">Call Us</span>
                <a
                  href="tel:+12029182132"
                  className="text-sm font-medium text-white no-underline hover:underline"
                >
                  +1 202-918-2132
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-3.5 text-base font-semibold">Download App</h3>
            <div className="flex items-center gap-3">
              <a href="#" className="app-btn">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzLVFsqDG_iNY0zJOd2nMcqBvpZeFU9G07OVka_3DCOQ&s=10"
                  alt="Download on the App Store"
                  className="block h-10 rounded sm:h-[42px]"
                />
              </a>
              <a href="#" className="app-btn">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIbjOJI-W5UqJi4Nqru2HDAFysCYNwk0JnjzgPeRgHxw&s=10"
                  alt="Get it on Google Play"
                  className="block h-10 rounded sm:h-[42px]"
                />
              </a>
            </div>
          </div>
        </div>

        {/* ---------- Column 2: Popular Categories ---------- */}
        <div className="min-w-0 flex-1 lg:min-w-[250px]">
          <h3 className="mb-5 inline-block min-w-[180px] border-b-2 border-white/40 pb-2 text-base font-semibold">
            Most Popular Categories
          </h3>
          <ul className="list-none p-0">
            {POPULAR.map((item) => (
              <li
                key={item}
                className="relative mb-3 pl-[15px] before:absolute before:left-0 before:text-white/70 before:content-['•']"
              >
                <a
                  href="#"
                  className="text-sm text-white/90 no-underline transition hover:text-white hover:underline"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Column 3: Customer Services ---------- */}
        <div className="min-w-0 flex-1 lg:min-w-[250px]">
          <h3 className="mb-5 inline-block min-w-[180px] border-b-2 border-white/40 pb-2 text-base font-semibold">
            Customer Services
          </h3>
          <ul className="list-none p-0">
            {SERVICES.map((item) => (
              <li
                key={item}
                className="relative mb-3 pl-[15px] before:absolute before:left-0 before:text-white/70 before:content-['•']"
              >
                <a
                  href="#"
                  className="text-sm text-white/90 no-underline transition hover:text-white hover:underline"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="mx-auto mt-10 max-w-[1200px] border-t border-white/20 pt-5 text-center">
        <p className="text-[13px] tracking-wide text-white/70">
          © 2026 All rights reserved. Reliance Retail Ltd.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
