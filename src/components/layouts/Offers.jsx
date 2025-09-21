import React from 'react'
import Flex from '../pages/Flex'
import { Product } from '../Product'
import product6 from "/src/assets/Product_1 (6).png"
import product7 from "/src/assets/Product_1 (7).png"
import product8 from "/src/assets/Product_2 (2).png"
import product9 from "/src/assets/Product_2 (3).png"
const Offers = () => {
  return (
<>
    <h2 className='mb-4 text-3xl  font-bold mt-[80px]'>Special Offers</h2>
    <Flex className={'mb-[80px]'} >
      <Product oneImg={product6} pBadge={"New"}/>
      <Product oneImg={product7} pBadge={"New"}/>
      <Product oneImg={product8} pBadge={"New"}/>
      <Product oneImg={product9} pBadge={"New"}/>
      
    </Flex>
    
    </>
  )
}

export default Offers