import { useState } from "react";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";

function Home({ books, toggleFavorite, likeBook }) {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  const filteredBooks = books.filter(book =>
    book.nom.toLowerCase().includes(search.toLowerCase()) &&
    (genre === "" || book.genre === genre)
  );

  return (
    <div className="container">
      <h1>Bibliothèque</h1>

      <SearchBar search={search} setSearch={setSearch} />
      <GenreFilter books={books} genre={genre} setGenre={setGenre} />

      {filteredBooks.map(book => (
        <BookCard
          key={book.id}
          book={book}
          toggleFavorite={toggleFavorite}
          likeBook={likeBook}
        />
      ))}
    </div>
  );
}

export default Home;