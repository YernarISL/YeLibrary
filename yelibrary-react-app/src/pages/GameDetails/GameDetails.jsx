import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchGameById,
  clearSelectedGame,
} from "../../store/slices/gameSearchSlice";
import "./GameDetails.css";

const GameDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedGame, loadingDetails, errorDetails } = useSelector(
    (state) => state.gameSearch
  );

  useEffect(() => {
    dispatch(fetchGameById({ id }));
    return () => dispatch(clearSelectedGame());
  }, [id, dispatch]);

  if (loadingDetails)
    return (
      <div className="game-details-page-wrapper">Loading game details…</div>
    );
  if (errorDetails)
    return (
      <div className="game-details-page-wrapper">Error: {errorDetails}</div>
    );
  if (!selectedGame)
    return <div className="game-details-page-wrapper">No game found.</div>;
  
  return (
    <div className="game-details-page-wrapper">
      <div className="game-details-container">
        <div className="game-details-left-container">
          <h1 className="game-details-heading">{selectedGame.name}</h1>
          <p>
            <strong>Released:</strong> {selectedGame.released}
          </p>
          <p>
            <strong>Rating:</strong> {selectedGame.rating}
          </p>
          <p>
            <strong>About</strong> <br/>
            {selectedGame.description || "No description available."}
          </p>
          <button className="game-details-back-btn" onClick={() => navigate("/home")} >Back to home</button>
        </div>
        <div className="game-details-right-container">
          {selectedGame.background_image && (
            <img
              src={selectedGame.background_image}
              alt="Game cover"
              className="game-cover-image"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default GameDetails;
