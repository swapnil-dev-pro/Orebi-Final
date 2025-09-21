import React from "react";

import { Link } from "react-router-dom";

import logo from "/src/assets/Logo (2).png"
import facebook from "/src/assets/Facebook.png"
import linkin from "/src/assets/Linkedin.png"
import instagram from "/src/assets/Instagram.png"
import minimal from "/src/assets/2020 Orebi Minimal e.png"
import Container from "../pages/Container";
import Flex from "../pages/Flex";
import Image from "../pages/Image";


const Footer = () => {
  return (
    <>
      <div className="py-10 bg-[#F5F5F3]">
        <Container>
          <Flex className={"justify-between"}>
            <div>
              <h3 className="text-center py-3 font-medium text-[16px]">MENU</h3>
              <ul className="gap-5 font-normal text-[14px] text-[#6D6D6D] items-center ">
                <Link to={"/"}>
                  <li className="hover:font-bold hover:text-[#262626] mb-2">Home</li>
                </Link>
                <Link to={"shop"}>
                  <li className="hover:font-bold hover:text-[#262626] mb-2">Shop</li>
                </Link>
                <Link to={"about"}>
                  <li className="hover:font-bold hover:text-[#262626] mb-2">
                    About
                  </li>
                </Link>
                <Link to={"contact"}>
                <li className="hover:font-bold hover:text-[#262626] mb-2">
                  Contacts
                </li>
                </Link>
               <Link to={"journal"}>
                <li className="hover:font-bold hover:text-[#262626]">
                  Journal
                </li>
               </Link>
              </ul>
               </div>

               <div>
              <h3 className="text-center py-3 font-medium text-[16px]">SHOP</h3>
              <ul className="gap-5 font-normal text-[14px] text-[#767676]">
                <Link to={"/"}>
                  <li className="hover:font-bold hover:text-[#262626] mb-2">Category 1</li>
                </Link>
                <Link to={"shop"}>
                  <li className="hover:font-bold hover:text-[#262626] mb-2">Category 2</li>
                </Link>
                <Link to={"about"}>
                  <li className="hover:font-bold hover:text-[#262626] mb-2">
                   Category 3
                  </li>
                </Link>
                <Link to={"contact"}>
                <li className="hover:font-bold hover:text-[#262626] mb-2">
                  Category 4
                </li>
                </Link>
               <Link to={"journal"}>
                <li className="hover:font-bold hover:text-[#262626]">
                 Category 5
                </li>
               </Link>
              </ul>
               </div>
                <div className="">
              <h3 className="text-center py-3 font-medium text-[16px]">HELP</h3>
              <ul className="gap-5 font-normal text-[14px] text-[#767676]">
                <Link to={"/"}>
                  <li className="hover:font-bold hover:text-[#262626] mb-2">Privacy Policy</li>
                </Link>
                <Link to={"shop"}>
                  <li className="hover:font-bold hover:text-[#262626] mb-2">Terms & Conditions</li>
                </Link>
                <Link to={"about"}>
                  <li className="hover:font-bold hover:text-[#262626] mb-2">Special E-shop</li>
                </Link>
                <Link to={"contact"}>
                <li className="hover:font-bold hover:text-[#262626] mb-2">Shipping</li>
                </Link>
               <Link to={"journal"}>
                <li className="hover:font-bold hover:text-[#262626]">Secure Payments</li>
               </Link>
              </ul>
               </div>
               <div>
                <h3 className=" text-[16px] font-medium">(052) 611-5711</h3>
                <h3  className="mb-[80px] mt-[20px] text-[16px] font-medium" >company@domain.com</h3>
                <p className="font-normal text-[14px] text-[#767676]">575 Crescent Ave. Quakertown, PA 18951</p>
               </div>
               <div className="mb-[100px] w-[120px h-[30px]]">
               <Link to={"/"}>
                <Image imgSrc={logo}/>
               </Link>
               </div>

               
          </Flex>
          <div className="flex mt-[50px] gap-x-[25px]">
           <Link to={"#"}>
            <Image imgSrc={facebook}/>
           </Link>
           <Link to={"#"}>
            <Image imgSrc={linkin}/>
           </Link>
           <Link to={"#"}>
            <Image imgSrc={instagram}/>
           </Link>
          </div>
           <Image className={"ml-[1000px]"} imgSrc={minimal}/>
        </Container>
      </div>
    </>
  );
};

export default Footer;
