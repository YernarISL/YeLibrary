import React from "react";
import "./Selector.css";

const Selector = () => {
    return (
        <div className="selector-container">
            <select className="selector" name="selection" id="">
                <option value="games">Games</option>
                <option valie="books">Books</option>
                <option valie="movies">Movies</option>
            </select>
        </div>
    );
}

export default Selector;