import React from 'react'
import ad from "/src/assets/Ad_1.png";
import ad2 from "/src/assets/Ad_2.png";
import ad3 from "/src/assets/Ad_3.png";
import Flex from '../pages/Flex';
import Container from '../pages/Container';
import Image from '../pages/Image';
import { Link } from 'react-router-dom';

const Sales = () => {
  return (
    <div className="bg-white lg:h-[800px] relative">
        <Container>
          <Flex>
            <div>
              <Link to={""}>
                <Image
                  className={"absolute lg:top-[10%] w-[550px]"}
                  imgSrc={ad}
                />
                <Link to={""}>
                  <Image
                    className={"ml-[650px] mt-[80px] w-[550px]"}
                    imgSrc={ad2}
                  />
                </Link>
              </Link>
              <Link to={""}>
                <Image
                  className={"ml-[650px] mt-[30px] w-[550px]"}
                  imgSrc={ad3}
                />
              </Link>
            </div>
          </Flex>
        </Container>
      </div>
  )
}

export default Sales