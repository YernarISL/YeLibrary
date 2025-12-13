import React from "react";

import "./Selector.css";
import { useDispatch } from "react-redux";
import { setSelectorOption } from "../../../store/slices/selectorSlice";

const Selector = () => {
  const dispatch = useDispatch();

  const handleSelectorOption = (selectorOption) => {
    dispatch(setSelectorOption(selectorOption));
  } 

  return (
    <div className="selector-container">
      <select className="selector" name="selection" id="" onChange={(e) => handleSelectorOption(e.target.value)}>
        <option value="games">Games</option>
        <option value="books">Books</option>
        <option value="movies">Movies</option>
      </select>
    </div>
  );
};

export default Selector;
