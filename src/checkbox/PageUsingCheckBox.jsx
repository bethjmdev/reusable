import React from "react";
import ReusableCheckbox from "./ReusableCheckbox";

function PageUsingCheckBox() {
  const handleCheckboxChange = (isChecked) => {
    console.log("Checkbox is now:", isChecked);
  };

  return (
    <div>
      <ReusableCheckbox
        label="Accept terms and conditions"
        onChange={handleCheckboxChange}
      />
    </div>
  );
}

export default PageUsingCheckBox;
