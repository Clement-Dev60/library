import { useState } from "react";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";

function Profile({ books, toggleFavorite }) {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  const favoriteBooks = books.filter(book => book.favorite);

  const filteredBooks = favoriteBooks.filter(book =>
    book.nom.toLowerCase().includes(search.toLowerCase()) &&
    (genre === "" || book.genre === genre)
  );

  return (
    <div className="container">
      <h1>Mes Favoris</h1>

      <SearchBar search={search} setSearch={setSearch} />
      <GenreFilter books={favoriteBooks} genre={genre} setGenre={setGenre} />

      {filteredBooks.map(book => (
        <BookCard
          key={book.id}
          book={book}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
}

export default Profile;