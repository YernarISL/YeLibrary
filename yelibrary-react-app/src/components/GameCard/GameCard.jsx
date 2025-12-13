import React from "react";
import { useNavigate } from "react-router";
import "./GameCard.css";

const GameCard = ({ game }) => {
  const name = game.name;
  const id = game.id;
  const gameBackgroundImg = game.background_image;
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/game/${id}`)
  }
  return (
    <div className="game-card-wrapper" onClick={handleClick}>
      <div className="game-card-container">
        <img className="game-card-image" src={gameBackgroundImg} alt="Game Background"/>
        <p className="game-card-name">{name}</p>
      </div>
    </div>
  );
}

export default GameCard;