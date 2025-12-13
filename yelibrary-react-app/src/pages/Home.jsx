import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "../components/Header/Header";
import GameSearch from "../components/GameSearch";
import MovieSearch from "../components/MovieSearch";
import BookSearch from "../components/BookSearch";
import { setGameQuery } from "../store/slices/gameSearchSlice";
import { setBookQuery } from "../store/slices/bookSearchSlice";
import { setMovieQuery } from "../store/slices/movieSearchSlice";
import HomeOverview from "../components/HomeOverview/HomeOverview";
import "./Home.css";

const Home = () => {
  const selectorOption = useSelector((state) => state.selector.selectorOption);
  const dispatch = useDispatch();
  const [localInput, setLocalInput] = useState("");

  const query = useSelector((state) => {
    switch (selectorOption) {
      case "games":
        return state.gameSearch.query;
      case "books":
        return state.bookSearch.query;
      case "movies":
        return state.movieSearch.query;
      default:
        return "";
    }
  });
  const handleSearchQuery = (val) => {
    console.log("Input typed:", val, "| selectorOption:", selectorOption);
    switch (selectorOption) {
      case "games":
        dispatch(setGameQuery(val));
        break;
      case "books":
        dispatch(setBookQuery(val));
        break;
      case "movies":
        dispatch(setMovieQuery(val));
        break;
    }
  };
  const renderSearchOption = () => {
    switch (selectorOption) {
      case "games":
        return <GameSearch />;
      case "movies":
        return <MovieSearch />;
      case "books":
        return <BookSearch />;
      default:
        return <GameSearch />;
    }
  };


  return (
    <div className="home-page-wrapper">
      <Header
        inputValue={localInput}
        setInputValue={(val) => {
          setLocalInput(val);
          handleSearchQuery(val);
        }}
      />
      {localInput.trim().length === 0 ? <HomeOverview /> : renderSearchOption()}
    </div>
  );
};

export default Home;
