import React, { useState } from "react";
import './ImageHoverChange.css'

function ImageHoverChange(props) {
  const [hovered, setHovered] = useState(false);
  const [timer, setTimer] = useState(null); // To store the timer ID

  const imageHover = props.imageHover;
  const originalImage = props.originalImage;

  const handleMouseEnter = () => {
    // Set a 15-second (15000 milliseconds) delay to change the image
    const delay = 300;
    const newTimer = setTimeout(() => {
      setHovered(true);
    }, delay);

    // Save the timer ID in the state
    setTimer(newTimer);
  };

  const handleMouseLeave = () => {
    // Clear the timer when the mouse leaves the image
    if (timer) {
      clearTimeout(timer);
    }
    setHovered(false);
  };

  return (
    <div className="image-container relative">
      <img
      style={{ borderRadius: '20px' }}
        src={hovered ? imageHover : originalImage}
        alt="Image"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />
    </div>
  );
}

export default ImageHoverChange;
