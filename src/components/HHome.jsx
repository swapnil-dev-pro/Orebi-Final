import React, { useEffect, useState } from "react";
import axios from "axios";

function HHome() {
  let [alldata, setAlldata] = useState([]);
  let [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function pdata() {
      let data = await axios.get("https://dummyjson.com/products");
      setAlldata(data.data.products);
    }
    pdata();
  }, []);

  // filter products based on search term
  const filteredData = alldata.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* 🔍 Search Box (in header or anywhere you want) */}
      <div className="p-4 bg-gray-100">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      <Banner />
      <Sales />
      <Container>
        <NewArival />
        <div className="-mx-3">
          <Slider {...settings}>
            {filteredData.map((item) => (
              <div key={item.id}>
                <Product
                  oneImg={item.thumbnail}
                  pBadge={item.category}
                  price={`$${item.price}`}
                />
              </div>
            ))}
          </Slider>
        </div>
      </Container>
    </>
  );
}

export default HHome;
