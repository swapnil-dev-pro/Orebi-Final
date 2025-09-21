import React from 'react'
import Flex from '../pages/Flex'
import { Product } from '../Product'
import product2 from "/src/assets/Product_3 (4).png"
import product3 from "/src/assets/Product_4 (4).png"
import product4 from "/src/assets/Product_4 (3).png"
import product5 from "/src/assets/Product_3 (5).png"
import Container from '../pages/Container'
import Image from '../pages/Image'
import shop from "/src/assets/Ads_2.png"
import { Link } from 'react-router-dom'

const BestSaler = () => {
  return (
   <>
    <h2 className='mb-4 text-3xl  font-bold'>Our Bestsellers</h2>
    <Flex>
      <Product oneImg={product2} pBadge={"New"}/>
      <Product oneImg={product3} pBadge={"New"}/>
      <Product oneImg={product4} pBadge={"New"}/>
      <Product oneImg={product5} pBadge={"New"}/>
      
    </Flex>
    <Container>
     <Link to={"/"}>
      <div className='my-[80px]'>
        <Image imgSrc={shop}/>
      </div>
     </Link>
    </Container>
   </>
  )
}

export default BestSaler