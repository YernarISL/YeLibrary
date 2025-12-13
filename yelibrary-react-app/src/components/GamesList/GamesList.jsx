import React from "react";
import { Link } from "react-router";
import GameCard from "../GameCard/GameCard";
import "./GamesList.css";

const GamesList = ({ games }) => {
  return (
    <div className="games-list-container">
      {games.length > 0 ? (
        games.map((game) => <GameCard key={game.id} game={game} />) 
      ) : (
        <p>No games available</p>
      )}      
    </div>
  );
};

export default GamesList;
