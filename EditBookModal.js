import React, { useState } from "react";
import API from "../api/api";

const EditBookModal = ({ book, onClose, onUpdate }) => {
  const [form, setForm] = useState(book);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.put(`/books/${book._id}`, form);
    onUpdate();
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Edit Book</h3>
        <form onSubmit={handleSubmit}>
          {["title", "author", "genre", "price", "stock", "publishedYear"].map(
            (field) => (
              <input
                key={field}
                name={field}
                value={form[field]}
                onChange={handleChange}
                placeholder={field}
              />
            )
          )}
          <button type="submit">Save</button>
          <button onClick={onClose}>Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default EditBookModal;