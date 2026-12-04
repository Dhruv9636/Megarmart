import React from "react";
import { IndianRupee, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSectionNavbar = ({ text, blueText, page, setSabhiProductsDetails, came, setAllProductsId }) => {
  const funk = (e) => {
    // console.log(e);
    setSabhiProductsDetails('king')
    
     localStorage.setItem('newItem', came)
    let ItemsIn = localStorage.getItem('newItem')
    setAllProductsId(ItemsIn)
  };
  return (
    <nav className="phoneSectionNav">
      <p className="deal">
        {text} <span className="phone">{blueText}</span>
      </p>
      {/* <button className="viewBtn">
              View All
              <ChevronRight className="viewBtnSign icons" />
            </button> */}
<Link to={page} className="sabhiViewInTheWorld">
      <button className="viewBtn" onClick={() => {
        funk()
        }}>
        
          View All
          <ChevronRight className="viewBtnSign icons" />
        
      </button>
      </Link>
    </nav>
  );
};

export default HeroSectionNavbar;
