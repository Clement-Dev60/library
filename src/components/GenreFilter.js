function GenreFilter({ books, genre, setGenre }) {
    const genres = [...new Set(books.map(book => book.genre))];
  
    return (
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="">Tous les genres</option>
        {genres.map((g, index) => (
          <option key={index} value={g}>{g}</option>
        ))}
      </select>
    );
  }
  
  export default GenreFilter;