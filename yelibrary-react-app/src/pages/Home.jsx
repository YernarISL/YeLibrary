import React from "react";
import "./Home.css";
import Header from "../components/Header/Header";
import SearchResult from "../components/SearchResults/SearchResult";
import GameSearch from "../components/GameSearch";

const Home = () => {
    return (
        <div className="home-page">
            <GameSearch/>
        </div>
    );
};

export default Home;