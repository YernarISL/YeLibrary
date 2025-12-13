import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBookById,
  clearSelectedBook,
} from "../../store/slices/bookSearchSlice";
import "./BookDetails.css";

const BookDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { selectedBook, loadingBookDetails, errorBookDetails } = useSelector(
    (state) => state.bookSearch
  );

  useEffect(() => {
    dispatch(fetchBookById({ id }));
    return () => dispatch(clearSelectedBook());
  }, [id, dispatch]);

  if (loadingBookDetails)
    return <div className="book-details-page-wrapper">Loading book details…</div>;

  if (errorBookDetails)
    return (
      <div className="book-details-page-wrapper">Error: {errorBookDetails}</div>
    );

  if (!selectedBook)
    return <div className="book-details-page-wrapper">No book found.</div>;

  return (
    <div className="book-details-page-wrapper">
      <div className="book-details-container">

        <div className="book-details-left-container">
          <h1 className="book-details-heading">
            {selectedBook.title || "Untitled Book"}
          </h1>

          <button
            className="book-details-back-btn"
            onClick={() => navigate("/home")}
          >
            Back to home
          </button>
        </div>

        <div className="book-details-right-container">
          {selectedBook.thumbnail && (
            <img
              src={selectedBook.thumbnail}
              alt={selectedBook.title}
              className="book-cover-image"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
