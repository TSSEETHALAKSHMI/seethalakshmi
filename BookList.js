import React, { useState } from "react";
import API from "../api/api";
import EditBookModal from "./EditBookModal";
import DeleteConfirmation from "./DeleteConfirmation";

const BookList = ({ books, onUpdate }) => {
  const [editBook, setEditBook] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleDelete = async () => {
    await API.delete(`/books/${deleteId}`);
    setDeleteId(null);
    onUpdate();
  };

  return (
    <div className="book-list">
      <table>
        <thead>
          <tr>
            <th>Title</th><th>Author</th><th>Genre</th><th>Price</th>
            <th>Stock</th><th>Year</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.genre}</td>
              <td>${b.price}</td>
              <td>{b.stock}</td>
              <td>{b.publishedYear}</td>
              <td>
                <button onClick={() => setEditBook(b)}>Edit</button>
                <button onClick={() => setDeleteId(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editBook && (
        <EditBookModal
          book={editBook}
          onClose={() => setEditBook(null)}
          onUpdate={onUpdate}
        />
      )}
      {deleteId && (
        <DeleteConfirmation
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
};

export default BookList;