import React from "react";
import "./SearchResult.css";
import { NavLink } from "react-router";
import { useParams } from "react-router";

const SearchResult = ({ games, loading, page, setPage }) => {
  if (loading) {
    return <div className="search-result-container">Loading...</div>;
  }

  if (!games.length) {
    return <div className="search-result-container">No results found.</div>;
  }

  return (
    <div className="search-result-container">
      <ul className="game-list">
        {games.map((game) => (
          <li key={game.id} className="game-item">
            <img
              src={game.background_image}
              alt={game.name}
              className="game-image"
            />
            <div className="game-title"><NavLink to={`/details/${game.id}`}>{game.name}</NavLink></div>
          </li>
        ))}
      </ul>

      <div className="pagination-controls">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span>Page {page}</span>
        <button onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
};

export default SearchResult;
