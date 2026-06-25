import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './Instagram.css';
import { Box, Image, Button, VStack } from '@chakra-ui/react';
import Instafeed from 'instafeed.js'; // Import the Instagram feed library
import {AiOutlineInstagram } from "react-icons/ai";


export default function InstagramSection() {

  const [instagramPosts, setInstagramPosts] = useState([]);

  useEffect(() => {
    const feed = new Instafeed({
      accessToken: 'IGQWROeG16b3VCYnBuWHByR2lqS0FFeUc4Q2RjMmxMY0EyZAnppMXJqUVpVb2pXNjdGTDk4bVNmTmpySkpLTkNFN0JjNGQ5UDE4UERQMWdCdmlKMEIxRExoNjZAJMXVZAWWZAtNlJmdnpVVVdYSWI5cEppLS1YSlJ3ZAkEZD', // Replace with your Instagram access token
      limit: 4, // Limit to the last 4 posts
      resolution: 'standard_resolution', // Adjust as needed
      template: '<a href="{{link}}" target="_blank"><img src="{{image}}" style="border-radius: 20px; padding-right: 10px; width:"100px"; height: 190px; " /></a>',
      target:'instafeed',
      after: function () {
        setInstagramPosts(this.getInstafeed());
      }
    });
    feed.run();
  }, []);

  const settings = {
    arrows: false,
    slidesToShow: 4,
    infinite: false,
  };

  return (
<Box paddingLeft={'54'} marginTop={"15px"} marginBottom={"15px"} width={'95vw'} justifyContent={"center"}>
    <div  className="flex flex-col gap-2 items-center md:items-start lg:items-start py-2.5">
      <a href="https://www.instagram.com/janelle.eg" target="_blank">
        <VStack display={"flex"} flexDirection={"row"} justifyContent={"center"}>
        <Button
        width={"100px"}
        height={"100px"}
        backgroundColor={"#FFC4E8"}  // Set the background color to grey
        color={"white"}
        padding={"2px"}
        borderRadius={"50%"}
        fontSize={"lg"}
        className="border-gray-300 shadow-md"  // Set border and shadow to grey
        >
          <AiOutlineInstagram fontSize={"60px"} />
        </Button>
        <p className="mb-0 text-2xl font-medium ml-1 text-gray-700">janelle.eg</p>
        </VStack>
      </a>
    </div>
    <Box paddingLeft={54} marginTop="10px" marginBottom={"10px"} width="95vw" justifyContent="center">
      <div id="instafeed" style={{ display: 'flex', flexDirection: 'row' }}>
        <Slider {...settings}>
          {instagramPosts.map((post, id) => (
            <Box
              key={id}
              className="gap-8 flex flex-col justify-between cursor-pointer relative"
              style={{ flex: '0 0 auto' }} // Set flex to auto to allow the box to shrink
            >
              <Image
                src={post.image}
                alt={`Instagram Post ${id + 1}`}
                width={"190px"}
                height={"190px"}
                borderRadius="10px"
                paddingRight="10px"
              />
            </Box>
          ))}
        </Slider>
      </div>
    </Box>


  <div className=" flex-col gap-2 items-center md:items-start lg:items-start py-2.5">
    <a href="https://www.instagram.com/janelle.eg" target="_blank">
      <VStack display={"flex"} flexDirection={"row"} justifyContent={"center"}>
      <Button
        textAlign={"center"}
        backgroundColor={"#FFC4E8"}
        color={"gray-700"}  // Set the text color to grey
        padding={"15px"}
        borderRadius={"4%"}
        fontSize={"20px"}
        className="border-gray-300 shadow-md p-4"  // Set border and shadow to grey
      >
        <AiOutlineInstagram />
        <p className="mb-0 text-base ml-3 font-serif font-light">Follow on Instagram</p>
      </Button>
      </VStack>
    </a>
  </div>
</Box>
  );
}