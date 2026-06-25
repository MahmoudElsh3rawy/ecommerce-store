import axios from "axios";
import {baseUrl} from "./apiHelper.js";
// const axios = require('axios');

export const signupRequestAPI = async (userData) => {
  console.log(userData)

  try {
    const response = await axios.post(`${baseUrl}/register`, {
      email: userData.email,
      name: userData.userName,
      password: userData.password,
    });

    if (response.status === 200) {
      console.log('Registration successful');
      return {status: 200, data: {}};
    } else {
      console.error('Registration failed');
      return {status: 500, data: {}};
    }
  } catch (error) {
    console.error('Error during registration:', error);
    return {status: 400, data: {}};
  }
};


export const loginRequestAPI = async (userData) => {
  try {
    const response = await axios.post(`${baseUrl}/login`, {
      name: userData.userName,
      password: userData.password,
    });
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const updateUserData = async (userId, name, email) => {
  try {
    const response = await axios.put(`${baseUrl}/updateUser/${userId}`, {
      name,
      email,
    });
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const deleteUser = async (userId) => {
  try {
    const response = await axios.delete(`${baseUrl}/deleteUser/${userId}`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const getAllUsers = async () => {
  try {
    const response = await axios.get(`${baseUrl}/getAllUsers`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const userById = async (userId) => {
  try {
    const response = await axios.get(`${baseUrl}/userById/${userId}`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const logout = async () => {
  try {
    const response = await axios.get(`${baseUrl}/logout`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};