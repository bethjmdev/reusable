import React, { useState } from "react";

function ReusableCheckbox({ label, checked: initialChecked, onChange }) {
  const [checked, setChecked] = useState(initialChecked || false);

  const handleChange = () => {
    setChecked(!checked);
    if (onChange) {
      onChange(!checked);
    }
  };

  return (
    <label>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
      />
      {label}
    </label>
  );
}

export default ReusableCheckbox;
