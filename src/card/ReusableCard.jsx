import React from "react";

function ReusableCard({ title, children }) {
  return (
    <div>
      {title && <h3>{title}</h3>}
      <div>
        {children}
      </div>
    </div>
  );
}

export default ReusableCard;
