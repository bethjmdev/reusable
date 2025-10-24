import React from "react";
import ReusableCard from "./ReusableCard";

function UsingCard() {
  return (
    <div>
      <ReusableCard title="Card Title">
        <p>This is the content of the card.</p>
        <button>Click me</button>
      </ReusableCard>

      <ReusableCard>
        <p>This card has no title, just content.</p>
      </ReusableCard>
    </div>
  );
}

export default UsingCard;
