import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { livresInitiaux } from "./data";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Navbar from "./components/Navbar";
import "./styles/base.css";

function App() {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : livresInitiaux;
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const toggleFavorite = (id) => {
    setBooks(books.map(book =>
      book.id === id ? { ...book, favorite: !book.favorite } : book
    ));
  };

  const likeBook = (id) => {
    setBooks(books.map(book =>
      book.id === id ? { ...book, like: book.like + 1 } : book
    ));
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={
            <Home books={books} toggleFavorite={toggleFavorite} likeBook={likeBook} />
          } />
          <Route path="/profile" element={
            <Profile books={books} toggleFavorite={toggleFavorite} />
          } />
          <Route path="/parametres" element={
            <Settings darkMode={darkMode} setDarkMode={setDarkMode} />
          } />
        </Routes>
      </Router>
    </div>
  );
}

export default App;