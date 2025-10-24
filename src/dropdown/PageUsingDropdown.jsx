import React from "react";
import ReusableDropdown from "./ReusableDropdown";

function PageUsingDropdown() {
  const handleSelect = (option) => {
    console.log("Selected:", option);
  };

  return (
    <div>
      <ReusableDropdown
        options={["Option 1", "Option 2", "Option 3"]}
        onSelect={handleSelect}
        placeholder="Choose an option"
      />
    </div>
  );
}

export default PageUsingDropdown;
