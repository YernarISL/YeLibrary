import { configureStore } from "@reduxjs/toolkit";
import gameSearchReducer from "./slices/gameSearchSlice";
import bookSearchReducer from "./slices/bookSearchSlice";
import movieSearchReducer from "./slices/movieSearchSlice";
import userReducer, { setUser, removeUser } from "./slices/userSlice";
import selectorReducer from "./slices/selectorSlice";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../configs/firebaseConfig";

export const store = configureStore({
  reducer: {
    user: userReducer,
    gameSearch: gameSearchReducer,
    bookSearch: bookSearchReducer,
    movieSearch: movieSearchReducer,
    selector: selectorReducer,
  }
})

onAuthStateChanged(auth, async (user) => {
  if (user) {
    const token = await user.getIdToken();
    store.dispatch(
      setUser({
        email: user.email,
        id: user.uid,
        token,
      })
    );
  } else {
    store.dispatch(removeUser());
  }
});

export default store;