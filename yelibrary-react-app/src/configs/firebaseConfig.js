// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAuh2FDNOeFCQwSZUBOJWpgWTj6QME2cYs",
  authDomain: "yelibrary-7ee2c.firebaseapp.com",
  projectId: "yelibrary-7ee2c",
  storageBucket: "yelibrary-7ee2c.firebasestorage.app",
  messagingSenderId: "608236235140",
  appId: "1:608236235140:web:8acdde0b95727f0b6f95d1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
export {auth, googleProvider}
export default { app }
