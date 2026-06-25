import React from "react";
import './FloatingButton.css'; // Import your CSS file

function FloatingButton(props) {
  const buttonName = props.buttonName
  const buttonImage = props.buttonImage;
  return (
    <div className="relative">
      <button className="floating-button" title={buttonName}>
      {/* <img src={buttonImage} alt="Icon" className="button-icon" /> */}
      {buttonImage}
      </button>
    </div>
  );
}

export default FloatingButton;
