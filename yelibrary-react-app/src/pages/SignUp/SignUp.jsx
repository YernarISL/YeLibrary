import React, { useState } from "react";
import auth from "../../configs/firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from "react-router";
import "./SignUp.css";
import { useDispatch, useSelector } from "react-redux";
import { signUpWithEmail } from "../../store/slices/userSlice";

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.user);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Provide email and password");
    if (password !== confirmPassword) return alert("Passwords do not match");
    try {
      const resultAction = await dispatch(signUpWithEmail({ email, password }));
      if (signUpWithEmail.fulfilled.match(resultAction)) {
        navigate("/home");
      } else {
        console.error(
          "Sign up error: ",
          resultAction.payload || resultAction.error
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  const passwordsMatchingCheck = () => {
    if (!email || !password) return "Provide email and password";
    if (password !== confirmPassword) "Passwords do not match";
  }

  return (
    <div className="sign-up-page-wrapper">
      <div className="sign-up-page-container">
        <h1 className="sign-up-logo-heading">YeLibrary</h1>
        <div className="sign-up-container">
          <h2 className="sign-up-header">Sign up</h2>
          <form className="sign-up-form-container" onSubmit={handleCreateUser}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button className="sign-up-btn">
              {status === "loading" ? "Signing up..." : "Sign up"}
            </button>
            {error && <p className="error">{error}</p>}
            <p>
              Have an account? <Link to="/login">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
