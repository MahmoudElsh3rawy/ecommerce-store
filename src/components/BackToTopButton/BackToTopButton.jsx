import React, { useState, useEffect } from "react";

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 0) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    // Cleanup the event listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buttonStyle = {
    display: isVisible ? 'block' : 'none',
    position: 'fixed', // Fixed position to keep it in view
    bottom: '20px', // Adjust this value for the desired distance from the bottom
    right: '10px', // Adjust this value for the desired distance from the right
    padding: '10px 20px', // Add padding for better visibility and aesthetics
    backgroundColor: 'white', // Change the background color
    color: 'black', // Change the text color
    borderRadius: '50px', // Add rounded corners
    cursor: 'pointer', // Add a pointer cursor
  };

  return (
    <button className="back-to-top-button font-bold text-xl" onClick={scrollToTop} style={buttonStyle}>
      ^
    </button>
  );
};

export default BackToTopButton;