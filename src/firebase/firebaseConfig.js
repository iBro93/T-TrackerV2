// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDhd9dExbgVskcVkMoGmQxw0PRrin5gS_Y",
  authDomain: "t-tracker-422315.firebaseapp.com",
  projectId: "t-tracker-422315",
  storageBucket: "t-tracker-422315.appspot.com",
  messagingSenderId: "137410298962",
  appId: "1:137410298962:web:fa73fa45d8fe756a0f8b8b",
  measurementId: "G-TWQTJ6GRP2",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
//android 137410298962-vb96tf8nls18i5jjvcn8d194f10svdag.apps.googleusercontent.com
