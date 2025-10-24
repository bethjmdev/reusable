import React from "react";
import TheButton from "./TheButton";

function ComponentUsingButton() {


  const handleClick = () => {
    console.log("Button clicked!");
  };
  

  return (
    <div>
      <ReusableButton onClick={handleClick}>
        Click Here
      </ReusableButton>
    </div>
  );
}

export default ComponentUsingButton;
