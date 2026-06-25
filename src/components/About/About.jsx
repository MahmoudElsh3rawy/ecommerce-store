import React, {useLayoutEffect} from "react";
import { Box, Image, Input, Button,  HStack, VStack} from '@chakra-ui/react';
// import FullContainer from "../FullContainer";
import AboutImage from "/images/imageabout.png"

const About = () => {


  return (
    <div className="w-full" style={{ background: "linear-gradient(180deg, #FFC4E8 10%, #FFFFFF 100%)" }}>
    <HStack
    className="gap-6 flex flex-col justify-between cursor-pointer my-9 px-16"
    justifyContent={"center"}
    alignItems={"center"}
    background={ "#eee"}
    marginTop= {"25px"}
    paddingTop={"5px"}
    paddingBottom={"5px"}
    >
    <VStack
    className="gap-6 flex flex-col justify-between cursor-pointer my-9 text-center"
          justifyContent={"center"}
          alignItems={"center"}   
    >
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl font-sans">About Us</h2>
        <p className="mt-1 text-lg font-bold leading-5 text-gray-600 font-serif">
        Janelle cosmetics is a luxury affordable Beauty Brand ✨
        </p>
        <p className="mt-1 text-lg leading-5 text-gray-600 font-serif">
        “Our main goal is to provide high quality products in the Egyptian market so that every girl would get to try our high quality products with fair affordable prices🤍”
        </p>
        <p className="mt-2 text-lg leading-5 text-gray-600 font-serif">
        With love, Enjy & Samar 💕
        </p>
        <p className="mt-1 text-lg leading-5 text-gray-600 font-serif">
        Make sure you follow @janelle.eg to stay updated.
        </p>
      </VStack>
    <VStack
    className="gap-6 flex flex-col justify-between cursor-pointer my-9"
          justifyContent={"center"}
          alignItems={"center"}
          borderTop={"20px"}
          marginTop= {"10px"}
          marginBottom= {"10px"}
          width= {'auto'}
          height= {'auto'}
          
    >
        <Image src={AboutImage} className="w-7/12 " style={{ borderRadius: '30px' }}/>
      </VStack>
    </HStack>
  </div>
      );
};

export default About;
