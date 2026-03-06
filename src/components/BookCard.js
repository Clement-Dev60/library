function BookCard({ book, toggleFavorite, likeBook }) {
    return (
      <div className="card">
        <h3>{book.nom}</h3>
        <p>{book.description}</p>
        <p><strong>Genre:</strong> {book.genre}</p>
        <p>❤️ {book.like}</p>
  
        {likeBook && (
          <button onClick={() => likeBook(book.id)}>Like</button>
        )}
  
        <button onClick={() => toggleFavorite(book.id)}>
          {book.favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        </button>
      </div>
    );
  }
  
  export default BookCard;