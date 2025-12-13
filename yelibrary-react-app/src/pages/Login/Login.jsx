import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  signInWithEmailThunk,
  signInWithGoogleThunk,
} from "../../store/slices/userSlice";
import { useNavigate } from "react-router";
import "./Login.css";
import googleIcon from "../../assets/google.png";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.user);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    try {
      const resultAction = await dispatch(
        signInWithEmailThunk({ email, password })
      );
      if (signInWithEmailThunk.fulfilled.match(resultAction)) {
        navigate("/home");
      } else {
        console.error(
          "Login failed:",
          resultAction.payload || resultAction.error
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const resultAction = await dispatch(signInWithGoogleThunk());
      if (signInWithGoogleThunk.fulfilled.match(resultAction)) {
        navigate("/home");
      } else {
        console.error(
          "Google login failed:",
          resultAction.payload || resultAction.error
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-page-container">
        <h1 className="login-logo-heading">YeLibrary</h1>
        <div className="login-container">
          <h2 className="login-header">Login</h2>
          <form className="login-form-container" onSubmit={handleUserSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              className="login-btn"
              type="submit"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Logging in..." : "Login"}
            </button>
            <div className="google-btn-container">
              <button
                className="google-login-button"
                onClick={handleGoogleLogin}
                disabled={status === "loading"}
              >
                <div className="google-icon-wrapper">
                  <img
                    className="google-icon"
                    src={googleIcon}
                    alt="Google G icon"
                  />
                </div>
                <span className="google-button-text">Sign in with Google</span>
              </button>
            </div>
          </form>

          {error && <p className="login-error">{error}</p>}
        </div>
      </div>
    </div>
  );
};

export default Login;
