import React, {useLayoutEffect} from "react";
import Slideshow from "../../components/SliderShow/Slide";
import About from "../../components/About/About";
import { background } from "@chakra-ui/react";
import TopSelling from "../../components/TopSellingProduct/TopSelling";
import InstagramSection from "../../components/InstagramSection/Instagram";
const Home = () => {

  useLayoutEffect(() => {
    document.body.style.backgroundColor = "#FFC4E8"
});

  return (
    <div>
      <div className="slideShow">
        <Slideshow />
      </div>
      <div className="topSelling">
        <TopSelling />
      </div>
      <div className="about">
        <About />
      </div>
      <div className="instagramSection">
        <InstagramSection />
      </div>
    </div>
  );
};

export default Home;
