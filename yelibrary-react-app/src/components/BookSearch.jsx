import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setBookQuery,
  setBookPage,
  fetchBooks,
} from "../store/slices/bookSearchSlice";
import Pagination from "./UI/Pagination/Pagination";
import BooksList from "./BooksList/BooksList";

const BookSearch = () => {
  const dispatch = useDispatch();

  const { query, books, page, limit, totalPages, loading } = useSelector(
    (state) => state.bookSearch
  );

  useEffect(() => {
    if (!query.trim()) return;
    dispatch(fetchBooks({ query, page, limit }));
  }, [query, page, limit]);

  const handlePageChange = (newPage) => {
    dispatch(setBookPage(newPage));
  };
console.log("📌 BookSearch RENDER:", { query, page, limit });
  return (
    <div>
      <BooksList books={books} />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default BookSearch;
