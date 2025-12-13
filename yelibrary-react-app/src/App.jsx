import React from "react";
import { useState } from "react";
import './App.css'; 
import Introduction from "./pages/Introduction";
import Home from "./pages/Home";
import GameDetails from "./pages/GameDetails/GameDetails";
import SignUp from "./pages/SignUp/SignUp";
import Login from "./pages/Login/Login";
import { BrowserRouter, Routes, Route } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile/Profile";
import BookDetails from "./pages/BookDetails/BookDetails";

function App() {

  return (
    <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Introduction />}></Route>
            <Route path="/home" element={<Home />}></Route>
            <Route path="/game/:id" element={<GameDetails />}></Route>
            <Route path="/book/:id" element={<BookDetails />}></Route>
            <Route path="/signup" element={<SignUp />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>}></Route>
          </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;