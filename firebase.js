// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC-28TYeX12QfbcMFil0hIcHixIo6K0-OA",
  authDomain: "fedratelogin.firebaseapp.com",
  projectId: "fedratelogin",
  storageBucket: "fedratelogin.firebasestorage.app",
  messagingSenderId: "83185809840",
  appId: "1:83185809840:web:59699dde9abfe56e0ebe75",
  measurementId: "G-FC3WT1RLPF",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
