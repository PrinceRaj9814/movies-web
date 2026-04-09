function MovieCard({ movie, onSelect }) {
  return (
    <img
      className="poster"
      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
      alt={movie.title}
      onClick={() => onSelect(movie)}
    />
  );
}

export default MovieCard;