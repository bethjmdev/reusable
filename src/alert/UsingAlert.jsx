import React, { useState } from "react";
import ReusableAlert from "./ReusableAlert";

function UsingAlert() {
  const [alertMessage, setAlertMessage] = useState("This is an info alert!");

  const closeAlert = () => setAlertMessage("");

  return (
    <div>
      <ReusableAlert
        message={alertMessage}
        type="info"
        onClose={closeAlert}
      />
      <button onClick={() => setAlertMessage("This is a warning alert!")}>
        Show Warning Alert
      </button>
    </div>
  );
}

export default UsingAlert;
