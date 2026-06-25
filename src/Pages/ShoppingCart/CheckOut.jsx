import React, { useState } from 'react';

const Checkout = () => {
  const [contactInfo, setContactInfo] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    secondPhoneNumber: '',
  });

  const [billingShippingInfo, setBillingShippingInfo] = useState({
    country: 'Egypt',
    city: '',
    address: '',
  });

  const products = [/* Array of products with name, quantity, price, and image */];

  const calculateTotal = () => {
    return products.reduce((total, product) => total + product.price * product.quantity, 0);
  };

  return (
    <div>
      <h1>Checkout</h1>
      <div className="checkout-container">
        <div className="checkout-form">
          <h2>Contact Information</h2>
          <div>
            <label htmlFor="fullName">Full Name:</label>
            <input
              type="text"
              id="fullName"
              value={contactInfo.fullName}
              onChange={(e) => setContactInfo({ ...contactInfo, fullName: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={contactInfo.email}
              onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="phoneNumber">Phone Number:</label>
            <input
              type="tel"
              id="phoneNumber"
              value={contactInfo.phoneNumber}
              onChange={(e) => setContactInfo({ ...contactInfo, phoneNumber: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="secondPhoneNumber">Second Phone Number (Optional):</label>
            <input
              type="tel"
              id="secondPhoneNumber"
              value={contactInfo.secondPhoneNumber}
              onChange={(e) => setContactInfo({ ...contactInfo, secondPhoneNumber: e.target.value })}
            />
          </div>
          <h2>Billing & Shipping</h2>
          <div>
            <p>Country: Egypt</p>
          </div>
          <div>
            <label htmlFor="city">City:</label>
            <input
              type="text"
              id="city"
              value={billingShippingInfo.city}
              onChange={(e) => setBillingShippingInfo({ ...billingShippingInfo, city: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="address">Address:</label>
            <input
              type="text"
              id="address"
              value={billingShippingInfo.address}
              onChange={(e) => setBillingShippingInfo({ ...billingShippingInfo, address: e.target.value })}
            />
          </div>
        </div>
        <div className="product-list">
          <h2>Product List</h2>
          {products.map((product, index) => (
            <div key={index} className="product-item">
              <img src={product.image} alt={product.name} />
              <p>Name: {product.name}</p>
              <p>Quantity: {product.quantity}</p>
              <p>Total Price: ${product.price * product.quantity}</p>
            </div>
          ))}
          <div className="total">
            <p>Total: ${calculateTotal()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;