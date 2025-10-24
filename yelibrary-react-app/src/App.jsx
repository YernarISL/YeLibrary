import React from "react";
import { useState } from "react";
import './App.css'; 
import Introduction from "./pages/Introduction";
import Home from "./pages/Home";
  
function App() {
  const [page, setPage] = useState("Introduction")

  const renderPage = () => {
    switch (page) {
      case "Introduction":
        return <Introduction navigateTo={setPage}/>
      case "Home":
        return <Home navigateTo={setPage}/>
      default:
        return <Introduction navigateTo={setPage}/>
    }
  }

  return (
    <div className="App">
        {renderPage()}
    </div>
  );
}

export default App;