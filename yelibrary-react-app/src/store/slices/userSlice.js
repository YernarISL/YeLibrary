import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../../configs/firebaseConfig";

export const signUpWithEmail = createAsyncThunk(
  "user/signUpWithEmail",
  async ({ email, password, displayName }, { rejectWithValue }) => {
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      if (displayName) {
        try {
          await updateProfile(userCred.user, { displayName });
        } catch (e) {
          console.warn("updateProfile failed:", e);

        }
      }

      return {
        email: userCred.user.email,
        id: userCred.user.uid,
        token: await userCred.user.getIdToken(),
        displayName: userCred.user.displayName || displayName || null,
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const signInWithEmailThunk = createAsyncThunk(
  "user/signInWithEmail",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      return {
        email: userCred.user.email,
        id: userCred.user.uid,
        token: await userCred.user.getIdToken(),
        displayName: userCred.user.displayName || null,
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const signInWithGoogleThunk = createAsyncThunk(
  "user/signInWithGoogle",
  async (_, { rejectWithValue }) => {
    try {
      const userCred = await signInWithPopup(auth, googleProvider);
      return {
        email: userCred.user.email,
        id: userCred.user.uid,
        token: await userCred.user.getIdToken(),
        displayName: userCred.user.displayName || null,
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const signOutThunk = createAsyncThunk(
  "user/signOut",
  async (_, { rejectWithValue }) => {
    try {
      await firebaseSignOut(auth);
      return {};
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  email: null,
  token: null,
  id: null,
  displayName: null,
  status: "",
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {

    setUser(state, action) {
      state.email = action.payload.email ?? null;
      state.token = action.payload.token ?? null;
      state.id = action.payload.id ?? null;
      state.displayName = action.payload.displayName ?? null;
      state.error = null;
    },
    removeUser(state) {
      state.email = null;
      state.token = null;
      state.id = null;
      state.displayName = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signUpWithEmail.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signUpWithEmail.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.email = action.payload.email;
        state.token = action.payload.token;
        state.id = action.payload.id;
        state.displayName = action.payload.displayName;
      })
      .addCase(signUpWithEmail.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      .addCase(signInWithEmailThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signInWithEmailThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.email = action.payload.email;
        state.token = action.payload.token;
        state.id = action.payload.id;
        state.displayName = action.payload.displayName;
      })
      .addCase(signInWithEmailThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      .addCase(signInWithGoogleThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signInWithGoogleThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.email = action.payload.email;
        state.token = action.payload.token;
        state.id = action.payload.id;
        state.displayName = action.payload.displayName;
      })
      .addCase(signInWithGoogleThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      .addCase(signOutThunk.fulfilled, (state) => {
        state.status = "idle";
        state.email = null;
        state.token = null;
        state.id = null;
        state.displayName = null;
      });
  },
});

export const { setUser, removeUser } = userSlice.actions;
export default userSlice.reducer;
