import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setGameQuery, setGamePage, fetchGames } from "../store/slices/gameSearchSlice";
import Header from "./Header/Header";
import GamesList from "./GamesList/GamesList";
import Pagination from "./UI/Pagination/Pagination";

const GameSearch = () => {
  const dispatch = useDispatch();

  const { query, games, page, limit, totalPages, loading } = useSelector(
    (state) => state.gameSearch
  );

  const handlePageChange = (newPage) => {
    dispatch(setGamePage(newPage));
  };

  useEffect(() => {
    if (!query.trim()) return;
    dispatch(fetchGames({ query, page, limit }));
  }, [query, page, limit]);

  return (
    <div>
      <GamesList games={games} />
      <Pagination page={page} onPageChange={handlePageChange} totalPages={totalPages}/>
    </div>
  );
};

export default GameSearch;
