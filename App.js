import React, { useEffect, useState } from "react";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";
import API from "./api/api";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await API.get("/books");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="container">
      <h1>📚 Book Inventory</h1>
      <AddBookForm onBookAdded={fetchBooks} />
      <BookList books={books} onUpdate={fetchBooks} />
    </div>
  );
}

export default App;