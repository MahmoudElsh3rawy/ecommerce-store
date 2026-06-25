import React, { useState } from 'react';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: 'Product A',
      price: 19.99,
      image: 'product-a.jpg',
    },
    {
      id: 2,
      name: 'Product B',
      price: 29.99,
      image: 'product-b.jpg',
    },
    // Add more products to the wishlist
  ]);

  const addToCart = (product) => {
    // Implement the logic to add the product to the shopping cart, e.g., make an API request to your backend.
    // You may need to maintain a shopping cart state.
  };

  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlist.filter((product) => product.id !== productId);
    setWishlist(updatedWishlist);
  };

  return (
    <div>
      <h1>Wishlist</h1>
      <ul>
        {wishlist.map((product) => (
          <li key={product.id}>
            <img src={product.image} alt={product.name} />
            <p>Name: {product.name}</p>
            <p>Price: ${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
            <button onClick={() => removeFromWishlist(product.id)}>Remove from Wishlist</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Wishlist;