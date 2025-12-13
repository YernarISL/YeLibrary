import React from "react";
import "./Introduction.css";
import backgroundImage from "../assets/LibBackground.jpg";
import cardOneIcon from "../assets/image 1.svg";
import cardTwoIcon from "../assets/image 3.svg";
import cardThreeIcon from "../assets/image 4.svg";
import { useNavigate } from "react-router";

const Introduction = () => {
  const navigate = useNavigate();

  return (
    <div className="intro-wrapper">
      <div className="main-container">
        <div className="hero-container">
          <div className="top-content">
            <h2 className="logo-heading">YeLibrary</h2>
            <button
              className="start-button"
              onClick={() => navigate("/signup")}
            >
              Get Started
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="M7.03033 8.64994L7.85529 9.4749L10.3302 7.00002L7.85529 4.52515L7.03033 5.35011L8.09691 6.41669H3.70025V7.58336H8.09691L7.03033 8.64994Z"
                  fill="white"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.5373 11.5373C14.0432 9.0314 14.0432 4.96859 11.5373 2.46273C9.03144 -0.043134 4.96864 -0.043134 2.46277 2.46273C-0.0430919 4.96859 -0.0430919 9.0314 2.46277 11.5373C4.96864 14.0431 9.03144 14.0431 11.5373 11.5373ZM10.7123 10.7123C12.7626 8.66206 12.7626 5.33794 10.7123 3.28769C8.6621 1.23744 5.33798 1.23744 3.28773 3.28769C1.23748 5.33794 1.23748 8.66206 3.28773 10.7123C5.33798 12.7626 8.6621 12.7626 10.7123 10.7123Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
          <div className="hero-content">
            <h1 className="hero-heading">
              Take a deep dive into the Magic Library
            </h1>
            <div className="introduction-input-section">
              <p className="placeholder-text">
                The main hero from dark fantasy world with...
              </p>
              <div className="message-button">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="21"
                  viewBox="0 0 15 21"
                  fill="none"
                >
                  <path
                    d="M8.07112 0.292892C7.6806 -0.0976315 7.04743 -0.0976314 6.65691 0.292892L0.292945 6.65686C-0.0975793 7.04738 -0.0975793 7.68054 0.292945 8.07107C0.68347 8.46159 1.31663 8.46159 1.70716 8.07107L7.36401 2.41421L13.0209 8.07107C13.4114 8.46159 14.0446 8.46159 14.4351 8.07107C14.8256 7.68054 14.8256 7.04738 14.4351 6.65685L8.07112 0.292892ZM7.36401 21L8.36401 21L8.36401 1L7.36401 1L6.36401 1L6.36401 21L7.36401 21Z"
                    fill="black"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <main className="main-content">
          <div className="polygon-shape"></div>
          <h2 className="section-one-header">
            List of things you can do using YeLibrary
          </h2>
          <div className="cards-section">
            <div className="card-one">
              <h2 className="card-header">Find whatever you want</h2>
              <p className="card-desc">
                Search for movies, games, and books using artificial
                intelligence integration.
              </p>
              <img className="card-one-icon" src={cardOneIcon} alt="ai icon" />
            </div>
            <div className="card-two">
              <h2 className="card-header">Write down your impressions</h2>
              <p className="card-desc">
                Bookmark your works and take notes on them.
              </p>
              <img
                className="card-two-icon"
                src={cardTwoIcon}
                alt="write icon"
              />
            </div>
            <div className="card-three">
              <h2 className="card-header">Vast Collection</h2>
              <p className="card-desc">
                Search for movies, games, and books using artificial
                intelligence integration.
              </p>
              <img
                className="card-three-icon"
                src={cardThreeIcon}
                alt="storage icon"
              />
            </div>
          </div>
          <div className="AI-section">
            <h1 className="section-two-header">Chat with Our AI Librarian</h1>
            <p className="section-two-desc">
              Simply describe what you're looking for, and let our AI find the
              perfect movies, games or books for you
            </p>
            <div className="AI-window"></div>
          </div>
        </main>

        <footer className="footer-content">
          <div className="column-one">
            <h2 className="logo-heading">YeLibrary</h2>
            <p className="footer-desc">
              Discover your next favorite book with intelligent recommendations
              tailored to your unique taste. Our AI understands what you love
              and finds the perfect match.
            </p>
            <button
              className="footer-button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Back to top
            </button>
            <p className="author">Author: Yernar Islambek</p>
          </div>
          <div className="column-two">
            <span>Quick Links</span>
            <ul className="column-two-links">
              <li>
                <a>About us</a>
              </li>
              <li>
                <a>Your favourites</a>
              </li>
              <li>
                <a>Browse movies</a>
              </li>
              <li>
                <a>Browse games</a>
              </li>
            </ul>
          </div>
          <div className="column-three">
            <span>Supports</span>
            <ul className="column-three-links">
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Term of Services</li>
            </ul>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Introduction;
