import React from "react";

const DeleteConfirmation = ({ onConfirm, onCancel }) => (
  <div className="modal">
    <div className="modal-content">
      <h3>Are you sure you want to delete this book?</h3>
      <button onClick={onConfirm}>Yes</button>
      <button onClick={onCancel}>No</button>
    </div>
  </div>
);

export default DeleteConfirmation;