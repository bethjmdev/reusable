import React, { useState } from "react";
import ReusableConfirmDialog from "./ReusableConfirmDialog";

function UsingConfirm() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleDelete = () => {
    console.log("Item deleted!");
    setIsDialogOpen(false);
  };

  const handleCancel = () => {
    console.log("Cancelled");
    setIsDialogOpen(false);
  };

  return (
    <div>
      <button onClick={() => setIsDialogOpen(true)}>Delete Item</button>

      <ReusableConfirmDialog
        isOpen={isDialogOpen}
        message="Are you sure you want to delete this item?"
        onConfirm={handleDelete}
        onCancel={handleCancel}
      />
    </div>
  );
}

export default UsingConfirm;
