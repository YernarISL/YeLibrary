import React, { useEffect } from "react";
import BookCard from "../BookCard/BookCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchTrendingBooks } from "../../store/slices/bookSearchSlice";
import "./HomeOverview.css";

function HomeOverview() {
  const dispatch = useDispatch();
  const { books, query, page, limit, loading, error } = useSelector(
    (state) => state.bookSearch
  );

  useEffect(() => {
    dispatch(fetchTrendingBooks({ query, page, limit }));
  }, [dispatch, query, page, limit]);

  return (
    <div className="home-overview-wrapper">
      <h1 className="home-overview-heading">Trending Books</h1>
      <p className="home-overview-subheading">Based on information of OpenLibrary.com</p>
      {loading && (
        <div className="home-overview-loading-section">
          loading books...
        </div>
      )}
      {error && (
        <div className="home-overview-error-section">
          Error while loading books: {error}
        </div>
      )}
      <div className="home-overview-container">
        <div className="trending-now-books-wrapper">
          <div className="trending-now-books-container">
            {books.map((book, index) => (
              <BookCard key={index} book={book} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeOverview;
