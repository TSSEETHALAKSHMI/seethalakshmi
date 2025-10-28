import React, { useState } from "react";
import API from "../api/api";

const AddBookForm = ({ onBookAdded }) => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    price: "",
    stock: "",
    publishedYear: "",
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/books", book);
    setBook({
      title: "",
      author: "",
      genre: "",
      price: "",
      stock: "",
      publishedYear: "",
    });
    onBookAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      {["title", "author", "genre", "price", "stock", "publishedYear"].map(
        (field) => (
          <input
            key={field}
            name={field}
            value={book[field]}
            onChange={handleChange}
            placeholder={field}
            required={["title", "author", "genre", "price"].includes(field)}
          />
        )
      )}
      <button type="submit">Add Book</button>
    </form>
  );
};

export default AddBookForm;