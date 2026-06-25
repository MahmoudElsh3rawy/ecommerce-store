import React, { useState } from 'react';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [matchingProducts, setMatchingProducts] = useState([]);

  // Replace with actual data from your PHP backend
  const allProducts = [
    { id: 1, name: 'Apple', image: 'apple.jpg' },
    { id: 2, name: 'Banana', image: 'banana.jpg' },
    { id: 3, name: 'Cherry', image: 'cherry.jpg' },
    // Add more products
  ];

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    // Filter products that match the search term at the beginning of their names
    const filteredProducts = allProducts.filter((product) =>
      product.name.toLowerCase().startsWith(term.toLowerCase())
    );
    setMatchingProducts(filteredProducts);
  };

  return (
    <div>
      <h1>Search Products</h1>
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={handleSearch}
      />
      <ul>
        {matchingProducts.map((product) => (
          <li key={product.id}>
            <img src={product.image} alt={product.name} />
            <p>Name: {product.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Search;