import React, { useLayoutEffect } from 'react'
import { Box, Button, Image, Link } from "@chakra-ui/react";
import ErrorIllustration1 from "../../assets/img/error.jpg"; // Replace with your custom illustration
import { useNavigate } from "react-router-dom";

function NotFoundPage() {
    const navigate = useNavigate();

    useLayoutEffect(() => {
        document.body.style.backgroundColor = "#FFC4E8"
   });

    return (
        <div className="back-ground">
            <section className="back-ground dark:bg-gray-900 flex flex-col justify-center items-center">
                <Box className="mt-12" display={"block"} flexDirection={"column"}>
                    <Image margin={"auto"} maxW={"800px"} src={ErrorIllustration1} alt="Error Illustration" style={{ borderRadius: '20px' }}/>
                    <Box marginTop={"10px"} display={"block"} justifyContent={"center"} alignItems={"center"} textAlign={"center"}>
                        <Button justifyContent={"center"} alignItems={"center"} textAlign={"center"} width={"200px"} margin={"auto"} backgroundColor={"white"} color={"black"} onClick={() => navigate("/")} _hover={{ backgroundColor: "black", color: "pink" }}>
                            Back to Homepage
                        </Button>
                    </Box>
                </Box>
            </section>

        </div>
            );
}

export default NotFoundPage;
