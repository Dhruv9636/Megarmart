import React, { useEffect } from "react";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import ExtraProdcts from "./ExtraProdcts";
import { Route, useNavigate } from "react-router-dom";

const SeenProduct = ({
  SamanDetail,
  mobileId,
  storeItem,
  setStoreItem,
  storeItemItem,
  setMobileId
}) => {
  const getData = async () => {
    const Result = await fetch(`https://dummyjson.com/products/${storeItem}`);
    const data = await Result.json();
    // console.log(data);
// console.log(mobileId)
    const response = await fetch(
      `https://dummyjson.com/products/category/${data.category}`
    );

    const responseData = await response.json();
    // console.log(storeItem)

    setProduct({
      firstImg: data.images[0],
      secondImg: data.images[1],
      thirdImg: data.images[2],
      price: data.price,
      discountPrice: data.discountPercentage,
      rating: data.rating.toFixed(1),
      phoneKaName: data.title,
      phoneKaBrand: data.brand,
      availabilityStatus: data.availabilityStatus,
      description: data.description,
      height: data.dimensions.height,
      width: data.dimensions.width,
      depth: data.dimensions.depth,
      weight: data.weight,
      stock: data.stock,
      warrunty: data.warrantyInformation,
    });

    // console.log(responseData)
    setPhoneKiDetails(responseData.products);
    // console.log(responseData.products);
    setImgUrl(data.images[0]);
  };

  const navigate = useNavigate();

  useEffect(() => {
    getData();
  }, [storeItem, mobileId]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [storeItem, mobileId]);

  const [Quantity, setQuantity] = useState(1);

  const [product, setProduct] = useState({});

  const [imgUrl, setImgUrl] = useState();

  const [phoneKiDetails, setPhoneKiDetails] = useState([]);

  const imageHover = (e) => {
    setImgUrl(e.target.src);
  };

  const [url, setUrl] = useState("");

  return (
    <div className="seenProduct">
      <div className="SingleProductDetail">
        <div className="productImagesForView">
          <div className="productImagesForViewMobileFirst">
            <img
              src={product.firstImg}
              className="productImagesForViewMobile"
              onMouseEnter={imageHover}
            />
          </div>
          <div className="productImagesForViewMobileFirst">
            <img
              src={product.secondImg}
              alt=""
              className="productImagesForViewMobile"
              onMouseEnter={imageHover}
            />
          </div>
          <div className="productImagesForViewMobileFirst">
            <img
              src={product.thirdImg}
              alt=""
              className="productImagesForViewMobile"
              onMouseEnter={imageHover}
            />
          </div>
        </div>

        <div className="singleImageView">
          {imgUrl ? (
            <img key={imgUrl} src={imgUrl} className="singleImageViewImage" />
          ) : (
            <div className="loader"></div>
          )}
        </div>
        <div className="ProductDetailSideBySide">
          <div className="MobileInfoShort">
            <p className="mobileNameOrignal">{product.phoneKaBrand}</p>
            <p className="mobileRating">
              ⭐{product.rating}{" "}
              <span className="mobileReviews">
                {" "}
                ({Math.floor(product.price)})
              </span>
            </p>
          </div>
          <p className="phoneDetailedName">{product.phoneKaName}</p>

          <div className="phoneExtraDetails">
            <p className="PhoneActualPrise">
              ₹{Math.floor(product.price * 93.77)}
            </p>
            <p className="PhoneDiscountPriseSection">
              ₹{Math.floor((product.discountPrice + product.price) * 93.77)}
            </p>
            <p className="PhoneWIthAllTaxes">{product.availabilityStatus}</p>
          </div>
          <br />
          <p className="PhoneDiscriptionInEnglish">{product.description}</p>

          <div className="PhoneColorChoose">
            <p className="PleaseChoose">
              choose a color{" "}
              <span>
                <ChevronRight className="ChooseIcon" />
              </span>
            </p>
            <div className="ChooseButtons">
              <button className="ChooseBtn">White</button>
              <button className="ChooseBtn">Red</button>
              <button className="ChooseBtn">Black</button>
            </div>
          </div>
          <p className="warranty">{product.warrunty}</p>
          <p className="phoneCondition">
            Height: {product.height}" Width: {product.width}"
          </p>
          <p className="phoneCondition">
            weight: {product.weight * 31} Depth: {product.depth}"
          </p>
          <p className="phoneCondition">{product.stock} Left only</p>
          <div className="buyButton">
            <div className="QuantityRelated">
              <button
                className="QuantityDown"
                onClick={() => {
                  if (Quantity > 1) {
                    setQuantity(Quantity - 1);
                  }
                }}
              >
                -
              </button>
              <p className="ActuallQuantity">{Quantity}</p>
              <button
                className="QuantityDown"
                onClick={() => {
                  setQuantity(Quantity + 1);
                }}
              >
                +
              </button>
            </div>
            <button className="AddBtn sameBtnvala">Add To Card</button>
            <button className="buyBtn sameBtnvala">Buy Now</button>
          </div>
        </div>
      </div>
      <br />
      <hr />
      <div className="AllMobiles">
        <h3 className="ExtraHead">
          Similar Products{" "}
          <span>
            <ChevronRight className="ExtraChooseIcon" />
          </span>
        </h3>
        <br />
        <div className="ExtraMobiles">
          {phoneKiDetails.map((phone, idx) => (
            <ExtraProdcts
              key={phone.id}
              Phonekey={phone.id}
              mobileImage={phone.images[0]}
              mobileName={phone.title}
              mobilePrice={phone.price}
              mobileDiscount={phone.discountPercentage}
              mobileId={mobileId}
              setStoreItem={setStoreItem}
              storeItem={storeItem}
              setMobileId={setMobileId}
            />
          ))}
        </div>
        <div className="lastBtns">
          <button
            className="lastButtons"
            onClick={() => {
              navigate("/");
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
          >
            Go To Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeenProduct;

// import React, { useEffect, useState } from "react";
// import { ChevronRight } from "lucide-react";
// import ExtraProdcts from "./ExtraProdcts";
// import { useNavigate } from "react-router-dom";

// const SeenProduct = ({ SamanDetail, mobileId, storeItem, setStoreItem }) => {
//   const navigate = useNavigate();

//   const [Quantity, setQuantity] = useState(1);
//   const [product, setProduct] = useState({});
//   const [imgUrl, setImgUrl] = useState("");
//   const [phoneKiDetails, setPhoneKiDetails] = useState([]);

//   const getData = async () => {
//     // 1. Single Product Fetch Karein
//     const Result = await fetch(`https://dummyjson.com/products/${storeItem}`);
//     const data = await Result.json();

//     // 2. Category URL Decide Karein (&& operator ke saath)
//     let categoryUrl = "";
//     if (storeItem >= 121 && storeItem <= 136) {
//       categoryUrl = "https://dummyjson.com/products/category/smartphones";
//     } else if (storeItem >= 16 && storeItem <= 42) {
//       categoryUrl = "https://dummyjson.com/products/category/groceries";
//     }

//     // 3. Similar Products Fetch Karein
//     if (categoryUrl) {
//       const response = await fetch(categoryUrl);
//       const responseData = await response.json();
//       setPhoneKiDetails(responseData.products);
//     }

//     setProduct({
//       images: data.images || [], // Saari images ka array save karein
//       price: data.price,
//       discountPrice: data.discountPercentage,
//       rating: data.rating ? data.rating.toFixed(1) : "0.0",
//       phoneKaName: data.title,
//       phoneKaBrand: data.brand || data.category, // Groceries me brand nahi hota, isliye category fallback
//       availabilityStatus: data.availabilityStatus,
//       description: data.description,
//       height: data.dimensions?.height,
//       width: data.dimensions?.width,
//       depth: data.dimensions?.depth,
//       weight: data.weight,
//       stock: data.stock,
//       warrunty: data.warrantyInformation,
//     });

//     setImgUrl(data.images?.[0] || "");
//     setQuantity(1); // Naya product khulne par quantity wapas 1 kar dein
//   };

//   useEffect(() => {
//     if (storeItem) {
//       getData();
//     }
//   }, [storeItem]);

//   useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   }, [storeItem]);

//   const imageHover = (e) => {
//     setImgUrl(e.target.src);
//   };

//   return (
//     <div className="seenProduct">
//       <div className="SingleProductDetail">

//         {/* Dynamic Thumbnails: Jitni images API me hongi utne hi boxes banenge */}
//         <div className="productImagesForView">
//           {product.images?.map((img, index) => (
//             <div key={index} className="productImagesForViewMobileFirst">
//               <img
//                 src={img}
//                 alt={`${product.phoneKaName} ${index + 1}`}
//                 className="productImagesForViewMobile"
//                 onMouseEnter={imageHover}
//               />
//             </div>
//           ))}
//         </div>

//         <div className="singleImageView">
//           {imgUrl ? (
//             <img key={imgUrl} src={imgUrl} className="singleImageViewImage" />
//           ) : (
//             <div className="loader"></div>
//           )}
//         </div>

//         <div className="ProductDetailSideBySide">
//           <div className="MobileInfoShort">
//             <p className="mobileNameOrignal">{product.phoneKaBrand}</p>
//             <p className="mobileRating">
//               ⭐{product.rating}{" "}
//               <span className="mobileReviews">
//                 ({Math.floor(product.price || 0)})
//               </span>
//             </p>
//           </div>
//           <p className="phoneDetailedName">{product.phoneKaName}</p>

//           <div className="phoneExtraDetails">
//             <p className="PhoneActualPrise">
//               ₹{Math.floor((product.price || 0) * 93.77)}
//             </p>
//             <p className="PhoneDiscountPriseSection">
//               ₹
//               {Math.floor(
//                 ((product.discountPrice || 0) + (product.price || 0)) * 93.77
//               )}
//             </p>
//             <p className="PhoneWIthAllTaxes">{product.availabilityStatus}</p>
//           </div>
//           <br />
//           <p className="PhoneDiscriptionInEnglish">{product.description}</p>

//           {/* Color option sirf Smartphones par dikhega, Groceries par hide rahega */}
//           {storeItem >= 121 && storeItem <= 136 && (
//             <div className="PhoneColorChoose">
//               <p className="PleaseChoose">
//                 choose a color{" "}
//                 <span>
//                   <ChevronRight className="ChooseIcon" />
//                 </span>
//               </p>
//               <div className="ChooseButtons">
//                 <button className="ChooseBtn">White</button>
//                 <button className="ChooseBtn">Red</button>
//                 <button className="ChooseBtn">Black</button>
//               </div>
//             </div>
//           )}

//           <p className="warranty">{product.warrunty}</p>
//           <p className="phoneCondition">
//             Height: {product.height}" Width: {product.width}"
//           </p>
//           <p className="phoneCondition">
//             weight: {(product.weight || 0) * 31}g Depth: {product.depth}"
//           </p>
//           <p className="phoneCondition">{product.stock} Left only</p>

//           <div className="buyButton">
//             <div className="QuantityRelated">
//               <button
//                 className="QuantityDown"
//                 onClick={() => {
//                   if (Quantity > 1) {
//                     setQuantity(Quantity - 1);
//                   }
//                 }}
//               >
//                 -
//               </button>
//               <p className="ActuallQuantity">{Quantity}</p>
//               <button
//                 className="QuantityDown"
//                 onClick={() => {
//                   setQuantity(Quantity + 1);
//                 }}
//               >
//                 +
//               </button>
//             </div>
//             <button className="AddBtn sameBtnvala">Add To Cart</button>
//             <button className="buyBtn sameBtnvala">Buy Now</button>
//           </div>
//         </div>
//       </div>

//       <br />
//       <hr />

//       <div className="AllMobiles">
//         <h3 className="ExtraHead">
//           Similar Products{" "}
//           <span>
//             <ChevronRight className="ExtraChooseIcon" />
//           </span>
//         </h3>
//         <br />
//         <div className="ExtraMobiles">
//           {phoneKiDetails.map((phone) => (
//             <ExtraProdcts
//               key={phone.id}
//               Phonekey={phone.id}
//               mobileImage={phone.images[0]}
//               mobileName={phone.title}
//               mobilePrice={phone.price}
//               mobileDiscount={phone.discountPercentage}
//               mobileId={mobileId}
//               setStoreItem={setStoreItem}
//               storeItem={storeItem}
//             />
//           ))}
//         </div>
//         <div className="lastBtns">
//           <button
//             className="lastButtons"
//             onClick={() => {
//               navigate("/");
//               window.scrollTo({
//                 top: 0,
//                 behavior: "smooth",
//               });
//             }}
//           >
//             Go To Home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SeenProduct;
