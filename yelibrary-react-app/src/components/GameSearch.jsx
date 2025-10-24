import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Header/Header";
import SearchResult from "./SearchResults/SearchResult";

const GameSearch = () => {
  const [query, setQuery] = useState("");
  const [games, setGames] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const limit = 20;

  useEffect(() => {
    if (!query.trim()) return;
    const fetchGames = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:5000/api/search/games`, {
          params: {
            q: query,
            page: page,
            limit: limit,
          },
        });
        setGames(res.data.results || []);
      } catch (error) {
        console.error(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchGames();
  }, [query, page]);

  return (
    <div>
      <Header inputValue={query} setInputValue={setQuery} />
      <SearchResult
        games={games}
        loading={loading}
        page={page}
        setPage={setPage}
      />
    </div>
  );
};

export default GameSearch;
