import baseUrl from "./apiHelper";
const axios = require('axios');

export const getAllProducts = async () => {
  try {
    const response = await axios.get(`${baseUrl}/product`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const getProductById = async (productId) => {
  try {
    const response = await axios.get(`${baseUrl}/product/${productId}`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};


export const getProductByCategory = async (categoryId) => {
  try {
    const response = await axios.get(`${baseUrl}/product/category/${categoryId}`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
}
// productDetails = {
//     product_name,
//     product_price, 
//     product_description, 
//     product_stock, 
//     product_color, 
//     images, 
//     category_id
// }

export const postProduct = async (productDetails) => {
  try {
    const response = await axios.post(`${baseUrl}/product`, {
      product_name: productDetails.product_name,
      product_price: productDetails.product_price,
      product_description: productDetails.product_description,
      product_stock: productDetails.product_stock,
      images: productDetails.images,
      category_id: productDetails.category_id
    });
    return response.data;
  } catch (error) {
    console.error(error);
  }
}

// productDetails = {
//     productId,    
//     product_name,
//     product_price, 
//     product_description, 
//     product_stock, 
//     product_color, 
//     images, 
//     category_id
// }

export const updateProduct = async (productDetails) => {
  try {
    const response = await axios.put(`${baseUrl}/product/${productDetails.productId}`, {
      product_name: productDetails.product_name,
      product_price: productDetails.product_price,
      product_description: productDetails.product_description,
      product_stock: productDetails.product_stock,
      product_color: productDetails.product_color,
      images: productDetails.images,
      category_id: productDetails.category_id,
    });
    return response.data;
  } catch (error) {
    console.error(error);
  }
}

export const deleteProduct = async (productId) => {
  try {
    const response = await axios.delete(`${baseUrl}/product/${productId}`);
    return response.data;
  } catch (error) {
    console.error(error);
  }
}