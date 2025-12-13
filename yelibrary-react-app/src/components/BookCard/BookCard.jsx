import React from 'react'
import placeholderBookImage from "../../assets/book-placeholder.png";
import { useNavigate } from 'react-router';
import "./BookCard.css";

function BookCard({ book }) {
  const title = book.title || "Untitled";
  const fullKey = book.key;
  const id = fullKey.replace("/works/", "");
  
  const coverId = book.cover_i;
  const coverUrl = coverId ? `http://localhost:5000/api/search/bookCover/?q=${coverId}` : placeholderBookImage;
  const navigate = useNavigate();
  return (
    <div className="book-card-wrapper" onClick={() => navigate(`/book/${id}`)}>
      <div className="book-card-container">
        <img className="book-cover-image" src={coverUrl} alt="Book cover" />
        <h4 className="book-title">{title}</h4>
      </div>
    </div>
  )
}   

export default BookCard;