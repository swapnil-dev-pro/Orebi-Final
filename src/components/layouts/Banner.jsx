import React from 'react'
import { Link } from 'react-router-dom'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const Banner = () => {
   var settings = {
    dots:true,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <>
    <Slider {...settings}>
      <div>
         <Link to={"/"}>
        <div  className='bg-[url(/src/assets/banner1.webp)] h-[500px] bg-center bg-cover'>

    </div>
    </Link>
      </div>
      <div>
         <Link to={"/"}>
        <div  className='bg-[url(/src/assets/banner2.webp)] h-[500px] bg-center bg-cover'>

    </div>
    </Link>
      </div>
     
    </Slider>
    
    {/* <Link to={"/"}>
        <div  className='bg-[url(/src/assets/banner1.webp)] h-[500px] bg-center bg-cover'>

    </div>
    </Link> */}
    </>
  )
}

export default Banner