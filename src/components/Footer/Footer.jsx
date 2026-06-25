import { Button, Image, Text, VStack } from "@chakra-ui/react";
// import { FaFacebook, FaInstagram } from "react-icons/fa";
import FullContainer from "../FullContainer";
import logo from "../../assets/Img/Logo.png";
import { AiOutlineInstagram,AiOutlineMail,AiOutlineFacebook } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

const Footer = () => {

  const navigate = useNavigate();

  return (
    <>
      <div className="py-[40px] w-full" style={{ background: "linear-gradient(180deg, #FFC4E8 10%, #FFFFFF 100%)", borderTop: "1px solid #efefef" }}>
        <FullContainer>
          <div className="flex flex-col lg:flex-row md:flex-row sm:flex-col w-full justify-between">
            <div className="flex flex-col items-center md:items-start lg:items-start gap-3">
              <p className="text-xl font-semibold">Information</p>
              <div className="flex flex-col gap-2 items-center md:items-start lg:items-start">
                  <VStack display={"flex"} flexDirection={"row"} justifyContent={"center"}>
                    <a className="mb-0 text-lg ml-3" href="" onClick={() => {
                navigate("/");
              }}>Home</a>
                  </VStack>
                  <VStack display={"flex"} flexDirection={"row"} justifyContent={"center"}>
                    <a className="mb-0 text-lg ml-3" href="" onClick={() => {
                navigate("/contact");
              }}>Contact Us</a>
                  </VStack>
                  <VStack display={"flex"} flexDirection={"row"} justifyContent={"center"}>
                    <a className="mb-0 text-lg ml-3" href="" onClick={() => {
                navigate("/faq");
              }}>FAQ’S</a>
                  </VStack>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-start lg:items-start gap-3">
              <p className="text-xl font-semibold">Social Links</p>
              <div className="flex flex-col gap-2 items-center md:items-start lg:items-start">
                <a href="https://www.instagram.com/janelle.eg" target="_blank">
                  <VStack display={"flex"} flexDirection={"row"} justifyContent={"center"}>
                    <Button backgroundColor={"#0080FF"} color={"white"} padding={"2px"} borderRadius={"50%"} fontSize={"lg"}>
                      <AiOutlineInstagram />
                    </Button>
                    <p className="mb-0 text-lg ml-3">Instagram</p>
                  </VStack>
                </a>
                <a href="https://www.facebook.com/janelleegypt" target="_blank">
                  <VStack display={"flex"} flexDirection={"row"} justifyContent={"center"}>
                    <Button backgroundColor={"#0080FF"} color={"white"} padding={"2px"} borderRadius={"50%"} fontSize={"lg"}>
                      <AiOutlineFacebook />
                    </Button>
                    <p className="mb-0 text-lg ml-3">Facebook</p>
                  </VStack>
                </a>
                <a href="mailto:info@janelle-eg.com" target="_blank">
                  <VStack display={"flex"} flexDirection={"row"} justifyContent={"center"}>
                    <Button backgroundColor={"#0080FF"} color={"white"} padding={"2px 2px"} borderRadius={"50%"} fontSize={"lg"}>
                      <AiOutlineMail />
                    </Button>
                    <p className="mb-0 text-lg ml-3">info@janelle-eg.com</p>
                  </VStack>
                </a>
              </div>
            </div>
          </div>
        </FullContainer>
        <FullContainer>
          <div style={{ display: "flex", justifyContent: "space-between", alignContent: "center", paddingTop: "30px", paddingBottom: "10px", flexWrap: "wrap" }}>
            <Button background={"non"} onClick={() => {
                  navigate("/Home");
                }}>
              <Image
              className="w-auto max-h-16"
                src={logo}
                alt="janelle store"
              />
            </Button>
            <VStack display={"flex"} flexDirection={"row"}>
              {/* <Text marginLeft={"2rem"}>
                Privacy Policy
              </Text>
              <Text marginLeft={"2rem"}>
                Terms of Service
              </Text> */}
              <Text marginLeft={"2rem"}>
              © 2023 janelle - All Right reserved!
              </Text>
            </VStack>
          </div>
        </FullContainer>
      </div>
    </>
  );
};

export default Footer;
