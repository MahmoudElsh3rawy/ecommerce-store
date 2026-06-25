import React, { useState } from 'react';
import img1 from "../../assets/img/img1.jpg";
import img2 from "../../assets/img/img2.jpg";
import img8 from "../../assets/img/img8.jpg";

const products = [
    {
      id: 1,
      name: "Throwback Hip Bag",
      href: "#",
      color: "Salmon",
      imageSrc: img1,
      imageAlt:
        "Salmon orange fabric pouch with match zipper, gray zipper pull, and adjustable hip belt.",
    },
    {
      id: 2,
      name: "Medium Stuff Satchel",
      href: "#",
      color: "Blue",
      imageSrc: img2,
      imageAlt:
        "Front of satchel with blue canvas body, black straps and handle, drawstring top, and front zipper pouch.",
    },
    {
        id: 2,
        name: "Medium Stuff Satchel",
        href: "#",
        color: "Blue",
        imageSrc: img8,
        imageAlt:
          "Front of satchel with blue canvas body, black straps and handle, drawstring top, and front zipper pouch.",
      },
    // More products...
  ];
const ShoppingCart = () => {
  const [cart, setCart] = useState(products); // State for the shopping cart

  // Function to add a product to the cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Function to remove a product from the cart by index
  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  // Function to update the quantity of a product in the cart
  const updateQuantity = (index, newQuantity) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity = newQuantity;
    setCart(updatedCart);
  };

  // Calculate the total cost of the items in the cart
  const calculateTotal = () => {
    return cart.reduce((total, product) => total + product.price * product.quantity, 0);
  };

  return (
    <div>
      {/* <h1>Your Shopping Cart</h1> */}
      {cart.length === 0 ? (
        <div>
          <p>Your cart is currently empty.</p>
          {/* <button onClick={() =>  Implement the return to shop action }>RETURN TO SHOP</button> */}
        </div>
      ) : (
        <div>
          {/* <ul>
            {cart.map((product, index) => (
              <li key={index}>
                <img src={product.image} alt={product.name} />
                <p>Name: {product.name}</p>
                <p>Price: ${product.price}</p>
                <p>
                  Quantity:
                  <button onClick={() => updateQuantity(index, product.quantity - 1)}>-</button>
                  {product.quantity}
                  <button onClick={() => updateQuantity(index, product.quantity + 1)}>+</button>
                </p>
                <p>Total: ${product.price * product.quantity}</p>
                <button onClick={() => removeFromCart(index)}>Remove</button>
              </li>
            ))}
          </ul>
          <p>Total: ${calculateTotal()}</p>
          <button onClick={() => Implement the checkout action }>Checkout</button> */}
            {<form className="mx-auto max-w-2xl px-4">
                <ul role="list" className="divide-y divide-gray-200">
                    {products.map((product) => (
                    <li
                        key={product.id}
                        className="flex items-center py-6"
                    >
                        <img
                            src={product.imageSrc}
                            alt={product.imageAlt}
                            className="h-16 w-16 flex-none rounded-md border border-gray-200"
                        />
                        <div className="ml-4 flex-auto">
                            <h3 className="font-medium text-gray-900">
                                <a href={product.href}>{product.name}</a>
                            </h3>
                            <p className="text-gray-500">{product.color}</p>
                        </div>
                    </li>
                    ))}
                </ul>

                <button
                    type="submit"
                    className="w-full rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50"
                >
                    Checkout
                </button>

            </form>
            }
        </div>
      )}
 
    </div>
  );
};

export default ShoppingCart;