import React from 'react'

import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import Container from './Container';
import Flex from './Flex';

const Shop = () => {
  return (
    <div className='bg-white p-[100px] w-full'>
      <Container>
        <Flex>
          <div>
            <h1 className='text-[49px] font-bold'>Products</h1>
            <p className='text-[#767676] text-[12px] flex items-center gap-x-3'>Home <FaArrowLeft /> Products</p>
            <h2 className='mt-[200px] text-[20px] font-bold'>Shop by Category</h2>
            <div>
              <ul className="gap-5 font-normal text-[#767676] gap-y-9">
                <Link to={"/"}>
                  <li className="hover:font-bold text-[16px] hover:text-[#262626] mb-4 mt-5">Category 1</li>
                </Link>
                <Link to={"shop"}>
                  <li className="hover:font-bold text-[16px] hover:text-[#262626] mb-4">Category 2</li>
                </Link>
                <Link to={"about"}>
                  <li className="hover:font-bold text-[16px] hover:text-[#262626] mb-4">
                   Category 3
                  </li>
                </Link>
                <Link to={"contact"}>
                <li className="hover:font-bold text-[16px] hover:text-[#262626] mb-4">
                  Category 4
                </li>
                </Link>
               <Link to={"journal"}>
                <li className="hover:font-bold text-[16px] hover:text-[#262626]">
                 Category 5
                </li>
               </Link>
              </ul>
               </div>
          </div>
        </Flex>
      </Container>
    </div>
  )
}

export default Shop