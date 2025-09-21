import React, { useEffect, useState } from "react";

import Logo from "/src/assets/Logo (2).png";
import { Link } from "react-router-dom";
import { HiBars3BottomLeft } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import Container from "../pages/Container";
import Flex from "../pages/Flex";
import Image from "../pages/Image";
import { useSelector } from "react-redux";
import { ImCross } from "react-icons/im";
import { FaCartArrowDown } from "react-icons/fa";
import axios from "axios";
import { Product } from "../Product";
import { useDispatch } from "react-redux";

const Header = () => {
  let [showCart, setShowCart] = useState(false);
  let [show, setShow] = useState(false);
  let [seen, setSeen] = useState(false);
  let data = useSelector((state) => state.cart.value);
  const [alldata, setAlldata] = useState([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    async function pdata() {
      let data = await axios.get("https://dummyjson.com/products");
      setAlldata(data.data.products);
    }
    pdata();
  }, []);

  // 🔍 filter while typing
  const handleSearch = (value) => {
    setQuery(value);
    if (value.trim() === "") {
      setResults([]);
    } else {
      const filtered = alldata.filter((item) =>
        item.title.toLowerCase().includes(value.toLowerCase())
      );
      setResults(filtered);
    }
  };

  // 🛒 handle product click → add to cart
  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    setResults([]); // close dropdown after click
    setQuery(""); // clear search input
  };

  // [[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]]

  return (
    <>
      <div className="py-8">
        <Container>
          <Flex className={""}>
            <div>
              <Link to={"/"}>
                <Image imgSrc={Logo} />
              </Link>
            </div>
            <div className="m-auto">
              <ul className="lg:flex gap-x-5 font-normal text-[14px] text-[#767676]">
                <Link to={"/"}>
                  <li className="hover:font-bold hover:text-[#262626]">Home</li>
                </Link>
                <Link to={"shop"}>
                  <li className="hover:font-bold hover:text-[#262626]">Shop</li>
                </Link>
                <Link to={"about"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    About
                  </li>
                </Link>
                <Link to={"contact"}>
                  <li className="hover:font-bold hover:text-[#262626]">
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
          </Flex>
        </Container>
      </div>

      <div className="bg-[#F5F5F3] py-7">
        <Container>
          <Flex className={"lg:justify-between"}>
            <div
              className="items-center lg:flex lg:gap-x-3 text-[14px] relative text-[#262626]"
              onClick={() => setShow(!show)}
            >
              <HiBars3BottomLeft />
              <h3>Shop by Category</h3>
              {/* '''''''''''''''''''''''''''''''''''''''''' */}
              {show && (
                <ul className="bg-white p-5 rounded-3xl absolute left-[170px]">
                  <li>
                    <a className="hover:font-bold" href="">
                      Beauty
                    </a>
                  </li>
                  <li>
                    <a className="hover:font-bold" href="">
                      Fragnece
                    </a>
                  </li>
                  <li>
                    <a className="hover:font-bold" href="">
                      Grocerice
                    </a>
                  </li>
                  <li>
                    <a className="hover:font-bold" href="">
                      Fourniture
                    </a>
                  </li>
                </ul>
              )}

              {/* .......................................... */}
            </div>
            <div className="lg:relative md:relative">
              <input
                type="text"
                placeholder="Search Products"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                // search on Enter
                className="p-[15px] md:ml-[50px] bg-white md:w-[500px] lg:w-[550px]outline-0"
              />
              <FaSearch className="absolute sm:[left-200px] md:top-1/2 md:left-[500px]lg  :left-[520px] lg:top-1/2 lg:-translate-y-1/2" />

              {/* Products Section */}
              {results.length > 0 && (
                <div className="absolute md:ml-[50px] mt-2 w-[500px] bg-white border rounded shadow-lg max-h-60 overflow-y-auto z-50">
                  {results.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleAddToCart(item)} // 🛒 add to cart on click
                      className="flex items-center gap-3 p-2 hover:bg-gray-100 cursor-pointer"
                    >
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-gray-500">${item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* ]]]]]]]]]]]]]]]]]] */}

            <div className="lg:flex md:flex md:gap-x-4 lg:gap-x-5 md:ml-[100px]">
              <div
                className="relative lg:gap-x-1 flex"
                onClick={() => setSeen(!seen)}
              >
                <FaUserAlt />
                <FaCaretDown />
                {seen && (
                  <ul className="bg-black text-white absolute top-[110%] z-10 p-5 underline">
                    <li>
                      <a href="http://">Sign up</a>
                    </li>
                    <li>
                      <a href="http://">Log in</a>
                    </li>
                    <li>
                      <a href="http://">Profile</a>
                    </li>
                    <li>
                      <a href="http://">Other</a>
                    </li>
                  </ul>
                )}
              </div>

              <FaCartArrowDown
                onClick={() => setShowCart(!showCart)}
                className="text-2xl"
              />
              {showCart && (
                <div className="w-[1000px] bg-teal-300 px-5 py-10 absolute top-45 right-0 z-10">
                  <ImCross
                    className="mb-2"
                    onClick={() => setShowCart(!showCart)}
                  />

                  <ul className="flex justify-between border-2 p-3">
                    <li className="w-[200px]">Title</li>
                    <li>price</li>
                    <li>quantity</li>
                    <li>Image</li>
                    <li>Total</li>
                  </ul>
                  {data.map((item) => (
                    <ul className="flex justify-between border-2 p-3">
                      <>
                        
                        <li>{item.title}</li>
                        <li>{item.price}</li>
                        <li>{item.quantity}</li>
                        <li>
                          <img src={item.img} className="w-[40px]" />
                        </li>
                        <li>
                          {parseFloat(item.price) * parseFloat(item.quantity)}
                        </li>
                      </>
                    </ul>
                  ))}
                  <div className="mt-5 p-3 border-t-2 font-bold">
                    Total:{" "}
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                    }).format(
                      data.reduce(
                        (total, item) =>
                          total +
                          parseFloat(item.price) * parseFloat(item.quantity),
                        0
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Header;
