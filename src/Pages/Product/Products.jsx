import React, { useEffect, useState } from 'react';
import { Box, Image, Input, Button,  HStack, VStack} from '@chakra-ui/react'
import img1 from "../../assets/img/img8.jpg";
import img2 from "../../assets/img/img10.jpg";
import img3 from "../../assets/img/img9.jpg";
import img4 from "../../assets/img/img11.jpg";
import rating from "../../assets/img/5starlarge.png";
import FullContainer from '../../components/FullContainer';
import ImageHoverChange from '../../components/ImageHoverChange/ImageHoverChange';
import FloatingButton from '../../components/FloatingButton/FloatingButton';
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
  ShoppingCartIcon,
  HeartIcon,
  ArrowPathIcon,
  EyeIcon,
  
} from "@heroicons/react/24/outline";

const Products = () => {
  const product = [
    {
      id: 1,
      name: "Brush Tube",
      href: "#",
      // color: "Salmon",
      price: "220.00 EGP",
      rating: rating,
      // imageSrc:
      //   "https://tailwindui.com/img/ecommerce-images/shopping-cart-page-04-product-01.jpg",
      // imageAlt:
      //   "Salmon orange fabric pouch with match zipper, gray zipper pull, and adjustable hip belt.",
    },
    {
      id: 2,
      name: "Squeeze Tube",
      // href: "#",
      // color: "Blue",
      price: "190.00 EGP",
      rating: rating,
      // imageSrc:
      //   "https://tailwindui.com/img/ecommerce-images/shopping-cart-page-04-product-02.jpg",
      // imageAlt:
      //   "Front of satchel with blue canvas body, black straps and handle, drawstring top, and front zipper pouch.",
    },
  ];

  // useEffect(() => {
  //   // Make an API request to your PHP backend to get category data
  //   fetch('/api/categories')
  //     .then((response) => response.json())
  //     .then((data) => setCategories(data))
  //     .catch((error) => console.error('Error fetching data:', error));
  // }, []);

  return (
    <FullContainer>
      <HStack
        className="gap-6 flex flex-col justify-between cursor-pointer my-9 px-16"
        justifyContent={"center"}
        alignItems={"center"}
        // background={ "#FFC4E8"}
        marginTop= {"25px"}
        paddingTop={"5px"}
        paddingBottom={"5px"}
      >
      {/* <div>
      <h1>All Categories</h1>
      </div> */}
      <VStack className="gap-6 flex flex-col justify-between cursor-pointer my-9 text-center"
        justifyContent={"center"}
        alignItems={"center"}
      >
        <HStack>
          <ImageHoverChange originalImage={img1} imageHover={img2}/>
          <VStack>
          <VStack>
              <FloatingButton buttonName={"wishlist"} buttonImage={<HeartIcon className="h-[16px] w-[16px]"/>}/>
            </VStack>
            <VStack paddingTop={'35px'}>
              <FloatingButton buttonName={"Quick View"} buttonImage={<EyeIcon className="h-[16px] w-[16px]"/>}/>
            </VStack>
            {/* <FloatingButton buttonName={"Compare"} buttonImage={<ArrowPathIcon className="h-[16px] w-[16px]"/>}/> */}
            <VStack paddingTop={'35px'}>
              <FloatingButton buttonName={"Add to cart"} buttonImage={<ShoppingCartIcon className="h-[16px] w-[16px]"/>}/>
            </VStack>
          </VStack>
        </HStack>
        <VStack className="gap-6 flex flex-row justify-between cursor-pointer"
          justifyContent={"flex-start"}
          alignItems={"flex-start"}
        >
          <Box className='text-base font-semibold'>{product[0].name}</Box>
          <Image className='w-[75px] h-[15px]' src={product[0].rating}/>
          <Box className='text-base font-semibold'>{product[0].price}</Box>
        </VStack>
      </VStack>
      <VStack className="gap-6 flex flex-col justify-between cursor-pointer my-9"
        justifyContent={"center"}
        alignItems={"center"}
        borderTop={"20px"}
        marginTop= {"10px"}
        marginBottom= {"10px"}
        width= {'auto'}
        height= {'auto'}
      >
        <HStack>
          <ImageHoverChange originalImage={img3} imageHover={img4}/>
          <VStack>
            <VStack>
              <FloatingButton buttonName={"wishlist"} buttonImage={<HeartIcon className="h-[16px] w-[16px]"/>}/>
            </VStack>
            <VStack paddingTop={'35px'}>
              <FloatingButton buttonName={"Quick View"} buttonImage={<EyeIcon className="h-[16px] w-[16px]"/>}/>
            </VStack>
            {/* <FloatingButton buttonName={"Compare"} buttonImage={<ArrowPathIcon className="h-[16px] w-[16px]"/>}/> */}
            <VStack paddingTop={'35px'}>
              <FloatingButton buttonName={"Add to cart"} buttonImage={<ShoppingCartIcon className="h-[16px] w-[16px]"/>}/>
            </VStack>
          </VStack>
        </HStack>
      
        <VStack className="gap-6 flex flex-row justify-between cursor-pointer"
          justifyContent={"flex-start"}
          alignItems={"flex-start"}
        >
          <Box className='text-base font-semibold'>{product[1].name}</Box>
          <Image className='w-[75px] h-[15px]' src={product[1].rating}/>
          <Box className='text-base font-semibold'>{product[1].price}</Box>
        </VStack>
      </VStack>
    </HStack>
    </FullContainer>
    
    // <div>
    //   <h1>All Categories</h1>
    //   {categories.map((category) => (
    //     <div key={category.id}>
    //       <h2>{category.name}</h2>
    //       <ul>
    //         {category.products.map((product) => (
    //           <li key={product.id}>
    //             <ImageHoverChange />
    //             <p>Name: {product.name}</p>
    //             <p>Price: ${product.price}</p>
    //             <p>Rating: {product.rating}/5</p>
    //           </li>
    //         ))}
    //       </ul>
    //     </div>
    //   ))}
    // </div>
  );
};

export default Products;