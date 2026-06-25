import React, {useState} from "react";
import Slider from "react-slick";
import img1 from "../../assets/img/img8.jpg";
import img2 from "../../assets/img/img9.jpg";
// import './Slide.css'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Box, Image, Input, Button,  HStack, VStack} from '@chakra-ui/react'
import { useNavigate } from "react-router-dom";

export default function TopSelling() {

  const navigate = useNavigate();

  const blogPosts = [
    {
        image: img1,
    },

    {
        image: img2,
    },
    {
        image: img1,
    },
    {
        image: img2,
    },
    {
        image: img1,
    },
];

  const settings = {
    arrows: false,
    // dots: true,
    infinite: true,
    autoplaySpeed: 3500,
    autoplay: true,
    speed: 500,
    pauseOnDotsHover: true,
    pauseOnFocus: true,
    swipeToSlide: true,
    slidesToShow:3,


  };

  return (
<Box paddingLeft={'54'} marginTop="10px" width={'95vw'} justifyContent={"center"}>
    <h2 className="text-center pt-9 pb-5 capitalize  text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl font-sans">Top Selling</h2>
  <Slider {...settings}>
    {blogPosts.map((post, id) => {
      return (
        <Box
          width={'350px'}
          margin={"auto"}
          justifyContent={"center"}
          alignItems={"center"}
          key={id}
          className="gap-6 flex flex-col justify-between cursor-pointer"
        >
          <Image height={'400px'} width={'auto'} margin={"auto"} src={post.image} style={{ borderRadius: '20px' }} />
        </Box>
      );
    })}
  </Slider>
</Box>
  );
}