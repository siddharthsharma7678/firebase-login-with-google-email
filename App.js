import "./App.css";
import "./index.css";
import Navbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Createflashcard from "./components/Createflashcard";
import Myflashcard from "./components/Myflashcard";
import Flashcarddetails from "./components/Flashcarddetails";
import Model from "./components/Model";
import { useEffect, useState } from "react";

import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  signInAnonymously,
  onAuthStateChanged,
} from "firebase/auth";
import { app } from "./firebase";

// initialize app from firebase.js

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="App">
      {user ? (
        <div>
          <p>Welcome, {user.displayName || user.email || "Anonymous"}</p>
          <button onClick={() => auth.signOut()}>Logout</button>
        </div>
      ) : (
        <div>
          <button
            onClick={() => signInWithRedirect(auth, new GoogleAuthProvider())}
          >
            Login with Google
          </button>
          <button onClick={() => signInAnonymously(auth)}>
            Login Anonymously
          </button>
        </div>
      )}
      {/* <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Createflashcard />}></Route>
          <Route path="/Myflashcard" element={<Myflashcard />}></Route>
          <Route
            path="/Flashcarddetails/:id"
            element={<Flashcarddetails />}
          ></Route>
          <Route path="/Model" element={<Model />}></Route>
        </Routes>
      </Router> */}
    </div>
  );
}

export default App;
