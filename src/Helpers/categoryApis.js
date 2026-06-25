import baseUrl from "./apiHelper";
const axios = require('axios');

export const getAllCategories = async () => {
  try {
    const response = await axios.get(`${baseUrl}/category`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const getCategoryById = async (categoryId) => {
  try {
    const response = await axios.get(`${baseUrl}/category/${categoryId}`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
}