import React from "react";
import BookCard from "../BookCard/BookCard";
import "./BooksList.css";

const BooksList = ({ books }) => {
  if (!books || books.length === 0)
    return <p>No books found</p>;

  return (
    <div className="books-list">
      {books.map((book) => (
        <BookCard key={book.key} book={book} />
      ))}
    </div>
  );
};

export default BooksList;
