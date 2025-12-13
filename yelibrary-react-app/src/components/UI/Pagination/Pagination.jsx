import React from "react";
import "./Pagination.css";
const Pagination = ({ page, totalPages, onPageChange }) => {
  const handleOnClickPrev = () => {
    onPageChange(page - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOnClickNext = () => {
    onPageChange(page + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pagination">
      <button disabled={page <= 1} onClick={handleOnClickPrev}>
        Prev
      </button>

      <span>
        {page} / {totalPages}
      </span>

      <button
        disabled={page >= totalPages}
        onClick={handleOnClickNext}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
