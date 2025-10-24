import React from "react";

// Reusable form field component
// Props:
// - label: The text label to show
// - value: The current value of the field
// - onChange: Callback to update parent state
// - type: Input type (default "text")
// - placeholder: Optional placeholder
function FormField({ label, value, onChange, type = "text", placeholder = "" }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      {/* Display the label */}
      <label>
        {label}
        <br />
        {/* Input element bound to value */}
        <input
          type={type}               // Set input type
          value={value}             // Controlled input value from parent
          placeholder={placeholder} // Optional placeholder
          onChange={(e) => onChange(e.target.value)} // Update parent state
        />
      </label>
    </div>
  );
}

export default FormField;
