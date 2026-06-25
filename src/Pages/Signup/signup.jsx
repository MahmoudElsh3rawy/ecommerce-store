import React from 'react';
import {useState } from 'react'
import { Box, Image, Input, Button } from '@chakra-ui/react'
import {
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
} from '@chakra-ui/react'
import img6 from "../../assets/Img/img2.jpg"
import styles from '../Login/login.module.css'
import {signupRequestAPI} from "../../Helpers/userApis";

function Signup() {
  const [userData, setUserData] = useState({
    userName: "",
    email: "",
    password: ""
  })

  const onFormChange =(key, value) => {
    setUserData({...userData, [key]:value})
  }

  
  const sendSignupRequest = async () => {
    console.log(userData)

    signupRequestAPI(userData).then((res) => {
      console.log(res)
      if(res.status === 200){
        console.log("Signup Successful")
        // redirect to home page
      }else{
        console.log("Signup Failed")
        // show error message
      }
    }).catch((err) => {
      console.log(err)
    })
  }

  return (
    <Box
      id={styles.mainContainer}
      display="flex"
      borderRadius="10px"
      boxShadow="rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;"
      width="90%"
      height="auto"
      margin="auto"
      marginTop="1%"
      bg='#FFC4E8'
      mb="1%"
    >
      <Box w="40%" id={styles.subContainer}>
        <Image
          w="100%"
          id={styles.img}
          src={img6}
          alt="loginImage"
          borderRadius="10px 0px 0px 10px"
        />
      </Box>

      <Box id={styles.subContainer2} w="60%">
        <>
        <Box
          align="left"
          // border="1px solid blue"
          margin="auto"
          w="100%"
          mt="20px"
        >
          <FormControl width="50%" margin="auto" mt="5%">
            <FormLabel id={styles.form3} mt="10%">
                Register
            </FormLabel>
            <FormControl isRequired mt="2%">
                <FormLabel>User Name</FormLabel>
                <Input
                    border="2px solid gray"
                    type="userName"
                    placeholder="User name"
                    name="userName"
                    value={userData.userName}
                    onChange={(e) => {onFormChange('userName', e.target.value)}}
                />
            </FormControl>
            
            <FormControl isRequired mt="2%">
                <FormLabel>Email</FormLabel>
                <Input
                    border="2px solid gray"
                    type="email"
                    placeholder="Email"
                    name="email"
                    value={userData.email}
                    onChange={(e) => {onFormChange('email', e.target.value)}}
                />
            </FormControl>
            
            <FormControl isRequired mt="2%">
                <FormLabel>Password</FormLabel>
                <Input
                    border="2px solid gray"
                    type="password"
                    placeholder="Password"
                    name="existingPassword"
                    value={userData.password}
                    onChange={(e) => {onFormChange('password', e.target.value)}}
                />
            </FormControl>
            
            <FormControl isRequired mt="2%">
                <FormLabel>Password confirmation</FormLabel>
                <Input
                    border="2px solid gray"
                    type="password"
                    placeholder="Password confirmation"
                    name="passwordConfirmation"
                    value={userData.passwordConfirmation}
                    onChange={(e) => {onFormChange('passwordConfirmation', e.target.value)}}
                />
                { userData.passwordConfirmation != userData.password && (
                    <FormErrorMessage>Email is required.</FormErrorMessage>
                )}
            </FormControl>
            
            <Button
              mt="5%"
              isDisabled={
                userData.userName.length === 0 ||
                userData.password.length === 0 ||
                userData.email.length === 0 ||
                userData.passwordConfirmation !== userData.password
              }
              colorScheme='pink'
              onClick={sendSignupRequest}
            >
              Register now
            </Button>   
          </FormControl>
        </Box>
        </>
      </Box>
    </Box>
         
    );
}

export default Signup;