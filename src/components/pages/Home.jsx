import React from 'react'
import Sales from '../layouts/Sales'
import Banner from '../layouts/Banner'
import Container from './Container'
import { NewArival } from '../layouts/NewArival'
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import axios from "axios";
import { NextArrow } from '../NextArrow'
import { PrevArrow } from '../PrevArrow'
import { useEffect, useState } from "react";
import { Product } from '../Product'
import BestSaler from '../layouts/BestSaler'
import Offers from '../layouts/Offers'



const Home = () => {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };
  {
    /* [[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]] */
  }

  let [alldata, setAlldata] = useState([]);
  useEffect(() => {
    async function pdata() {
      let data = await axios.get('https://dummyjson.com/products');
      setAlldata(data.data.products);
    }
    pdata();
  });
  return (
    <>
    <Banner/>
    <Sales/>
      <Container>
        <NewArival />
        <div className="-mx-3">
          <Slider {...settings}>
          {alldata.map((item) => (
            <div>
              <Product
                oneImg={item.thumbnail}
                pBadge={item.category}
                price={`${item.price}`}
                title={item.title}
              />
            </div>
          ))}
        </Slider>
        <BestSaler/>
        <Offers/>
        </div>
      </Container>
    </>
  );
}


export default Home