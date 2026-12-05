import React, { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dropdowns from "./components/Dropdowns";
import Hero from "./components/Hero";
import Hero_2 from "./components/Hero_2";
import Hero_3 from "./components/Hero_3";
import HeroSectionNavbar from "./components/HeroSectionNavbar";
import Footer from "./components/Footer";
import LoginPages from "./components/LoginPages";
import SeenProduct from "./components/SeenProduct";
import AllProducts from "./components/AllProducts";
import AllCategoryProducts from "./components/AllCategoryProducts";
import SearchResults from "./components/SearchResults";
import Cart from "./components/Cart";

const App = () => {
  const { pathname } = useLocation();
  /* Home sections sirf "/" par dikhein — Cart/Search/Products pages par nahi */
  const isHome = pathname === "/";
  /* ----------------------------- state ----------------------------- */
  const [mobilesId, setMobilesId] = useState();

  const [products, setProduct] = useState([]);
  const [essentials, setEssentials] = useState([]);
  const [mobiles, setMobiles] = useState([]);
  const [wholeProducts, setWholeProdcts] = useState([]);
  const [sabhiProducts, setSabhiProducts] = useState([]);
  const [sabhiProductsDetails, setSabhiProductsDetails] = useState(9);

  const [allProductsId, setAllProductsId] = useState(() =>
    localStorage.getItem("newItem")
  );

  const [storeItem, setStoreItem] = useState(() =>
    localStorage.getItem("storeItem")
  );

  /* ----------------------------- fetching ----------------------------- */
  const getDailyEssentials = async () => {
    const result = await fetch(
      "https://dummyjson.com/products/category/groceries?limit=9"
    );
    const data = await result.json();
    setEssentials(data.products);
  };

  const getProducts = async () => {
    if (!allProductsId) return;
    const newProduct = await fetch(
      `https://dummyjson.com/products/category/${allProductsId}`
    );
    const finalProduct = await newProduct.json();
    setWholeProdcts(finalProduct.products);
  };

  const getProduct = async () => {
    const response = await fetch("https://dummyjson.com/products?limit=0");
    const data = await response.json();

    const randomProducts = data.products
      .sort(() => Math.random() - 0.5)
      .slice(0, 10);

    setProduct(randomProducts);
  };

  const getMobiles = async () => {
    const response = await fetch(
      "https://dummyjson.com/products/category/smartphones?limit=7"
    );
    const data = await response.json();
    setMobiles(data.products);
  };

  const getAllProducts = async () => {
    const response = await fetch("https://dummyjson.com/products?limit=0");
    const data = await response.json();
    setSabhiProducts(data.products);
  };

  useEffect(() => {
    getDailyEssentials();
    getProduct();
    getMobiles();
  }, []);

  useEffect(() => {
    getAllProducts();
  }, [sabhiProductsDetails]);

  useEffect(() => {
    getProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allProductsId]);

  const buttons = [
    "smartphones",
    "groceries",
    "mens-shirts",
    "beauty",
    "kitchen-accessories",
    "mobile-accessories",
    "mens-shoes",
    "furniture",
  ];

  /* ----------------------------- render ----------------------------- */
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Navbar />

      {/* ============ Category pills ============ */}
      {/* Mobile: horizontal scroll | Desktop: evenly spread */}
      <div className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto border-b border-black/5 px-4 py-2.5 sm:px-6 md:justify-between md:gap-1 lg:px-10">
        {buttons.map((came, index) => (
          <Dropdowns
            key={index}
            came={came}
            setAllProductsId={setAllProductsId}
          />
        ))}
      </div>

      <Routes>
        <Route path="/" element={null} />

        <Route
          path="/Details"
          element={
            <SeenProduct
              SamanDetail={mobilesId}
              storeItem={storeItem}
              setMobileId={setMobilesId}
              mobileId={mobilesId}
              setStoreItem={setStoreItem}
            />
          }
        />

        <Route path="/logIn" element={<LoginPages />} />

        <Route path="/Search" element={<SearchResults />} />

        <Route path="/Cart" element={<Cart />} />

        <Route
          path="/AllProducts"
          element={
            <div className="grid w-full grid-cols-2 gap-3 px-4 py-4 sm:grid-cols-3 sm:px-6 md:grid-cols-4 lg:grid-cols-6 lg:px-10">
              {sabhiProducts.map((product) => (
                <AllCategoryProducts
                  key={product.id}
                  productId={product.id}
                  productMeImage={product.images[0]}
                  productName={product.title.split(" ").slice(0, 2).join(" ")}
                  productPrice={Math.floor(product.price * 93.97)}
                  productDiscount={Math.floor(
                    product.price * 93.97 + product.discountPercentage * 93.97
                  )}
                  productSave={Math.floor(product.discountPercentage * 93.97)}
                  setStoreItem={setStoreItem}
                />
              ))}
            </div>
          }
        />

        <Route
          path="/Products"
          element={
            <div className="grid w-full grid-cols-2 gap-3 px-4 py-4 sm:grid-cols-3 sm:px-6 md:grid-cols-4 lg:grid-cols-6 lg:px-10">
              {wholeProducts.map((product) => (
                <AllProducts
                  key={product.id}
                  productKiId={product.id}
                  productMeImage={product.images[0]}
                  ProductKaName={product.title}
                  productKaPrice={Math.floor(product.price * 93.97)}
                  productKiChhoot={Math.floor(
                    product.price * 93.97 + product.discountPercentage * 93.97
                  )}
                  productMeSave={Math.floor(product.discountPercentage * 93.97)}
                  setStoreItem={setStoreItem}
                />
              ))}
            </div>
          }
        />
      </Routes>

      {/* ============ Home sections (sirf "/" par) ============ */}
      {isHome && (
        <>
      <section className="w-full px-4 pt-6 sm:px-6 lg:px-9">
        <HeroSectionNavbar
          text="Grab the best deal on"
          blueText="Smartphones"
          came="smartphones"
          setAllProductsId={setAllProductsId}
          setSabhiProductsDetails={setSabhiProductsDetails}
          page="/Products"
        />

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 lg:gap-4">
          {mobiles.map((mobile) => (
            <Hero
              key={mobile.id}
              phoneId={mobile.id}
              storeItem={storeItem}
              setStoreItem={setStoreItem}
              phoneName={mobile.title}
              phonePrice={Math.floor(mobile.price * 93.77)}
              phoneImage={mobile.images[2] || mobile.images[0]}
              phoneSave={Math.floor(mobile.discountPercentage * 93.77)}
              phoneDiscount={
                Math.floor(mobile.price * 93.77) +
                Math.floor(mobile.discountPercentage * 93.77)
              }
              mobileId={mobilesId}
              setMobileId={setMobilesId}
            />
          ))}
        </div>
      </section>

      {/* ============ Top Categories ============ */}
      <section className="w-full px-4 pt-10 sm:px-6 lg:px-9">
        <HeroSectionNavbar
          text="Shop From"
          blueText="Top Categories"
          page="/AllProducts"
          setSabhiProductsDetails={setSabhiProductsDetails}
        />

        <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10">
          {products.map((product) => (
            <Hero_2
              key={product.id}
              productId={product.id}
              productName={product.category}
              productImage={product.images[0]}
              setAllProductsId={setAllProductsId}
            />
          ))}
        </div>
      </section>

      {/* ============ Daily Essentials ============ */}
      <section className="w-full px-4 pb-12 pt-10 sm:px-6 lg:px-9">
        <HeroSectionNavbar
          text="Daily"
          blueText="Essentials"
          page="/AllProducts"
          setSabhiProductsDetails={setSabhiProductsDetails}
        />

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-9">
          {essentials.map((essential) => (
            <Hero_3
              key={essential.id}
              essentialId={essential.id}
              essentialName={essential.title}
              essentialImage={essential.images[0]}
              storeItem={storeItem}
              setStoreItem={setStoreItem}
              setMobileId={setMobilesId}
              mobileId={mobilesId}
            />
          ))}
        </div>
      </section>

      </>
      )}

      <Footer />
    </div>
  );
};

export default App;
