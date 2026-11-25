import React from 'react'
import { IndianRupee, Phone } from "lucide-react";

const AllProducts = () => {
  return (
    <div className="phoneDetails">
      <div className="phoneImage">
        <img src='#' alt="Mobile" className="phoneImg" />
      </div>
      <div className="phonePriseSection">
        <p className="phoneName align">hello</p>
        <div className="phonePriseVala">
          <p className="phonePriseSign align">
            <IndianRupee className="rupee" />
            hello
          </p>
          <p className="phonePriseSign wrong align">
            <span className="phonewrongRupee">₹ </span>
            hello
          </p>
        </div>
        <p className="phonePrise phonePriseSign align">
          Save - <IndianRupee className="rupee" />
          hello
        </p>
      </div>
    </div>
  )
}

export default AllProducts