import React from 'react';
import { ChevronDown } from "lucide-react";
import { Link } from 'react-router-dom';

const Dropdowns = ({ came, setAllProductsId }) => {
  const funk = () => {
     localStorage.setItem('newItem', came)
    let ItemsIn = localStorage.getItem('newItem')
    setAllProductsId(ItemsIn)
    // console.log(ItemsIn)
  };
  return (
    <div className='showOff' onClick={funk}>
      <Link to="/Products" className='jushowOff'>
      <button className='btns'>
        {came} <ChevronDown className='ChevronDown' />
      </button>
      </Link>
    </div>
  );
};

export default Dropdowns;
