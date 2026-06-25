import React, {useState} from "react";
import Slider from "react-slick";
import img1 from "../../assets/img/img1.jpg";
import img2 from "../../assets/img/img2.jpg";
import img3 from "../../assets/img/img3.jpg";
import img4 from "../../assets/Img/img4.jpg"
import img6 from "../../assets/Img/img6.jpg"
// import './Slide.css'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Box, Image, Input,  HStack, VStack} from '@chakra-ui/react'
import { useNavigate } from "react-router-dom";

export default function SimpleSlider() {

  const navigate = useNavigate();

  const blogPosts = [
    {
        image: img6,
    },
    {
        image: img1,
    },
    {
        image: img2,
    },
    {
        image: img3,
    },
    // {
    //     image: img4,
    // },
];

  const settings = {
    arrows: true,
    // dots: true,
    infinite: true,
    autoplaySpeed: 3500,
    autoplay: true,
    speed: 500,
    pauseOnDotsHover: true,
    pauseOnFocus: true,
    swipeToSlide: true,

  };

  const Button = ({ imageIndex }) => {
    if (imageIndex === 0) {
      return (
        <div>
          <VStack
          className="gap-6 flex flex-col justify-between cursor-pointer my-9"
          justifyContent={"center"}
          alignItems={"center"}
          textAlign={'center'}
          borderTop={"20px"}
          background={"#FFC4E8"}
          width= {'20vh'}
          height= {'6vh'}
          // borderRadius={'35%'}
          position={"absolute"}
          display={'flex'}
          top={'45%'}
          left={'50%'}
          transform={'translate(-50%, -80%)'}
    >
        <button className="font-bold text-slate-950 text-sm " onClick={() => {
                navigate("/products");
              }}>Shop Now</button>;
        </VStack>
        </div>
      )
    }
    return null;
  };

  return (
<Box paddingLeft={'54'} marginTop="10px" width={'95vw'} justifyContent={"center"}>
  <Slider {...settings}>
    {blogPosts.map((post, id) => {
      return (
        <Box
          width={'350px'}
          margin={"auto"}
          justifyContent={"center"}
          alignItems={"center"}
          key={id}
          className="gap-6 flex flex-col justify-between cursor-pointer relative"
        >
          
          <Image height={'400px'} width={'auto'} margin={"auto"} src={post.image} style={{ borderRadius: '20px' }} />
          <Button imageIndex={id} />
        </Box>
      );
    })}
  </Slider>
</Box>
  );
}