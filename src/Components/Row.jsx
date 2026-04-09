import MovieCard from "./MovieCard";

function Row({ title, movies, onSelect }) {
  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="row-posters">
        {movies.map(movie => (
          <MovieCard key={movie.imdbID} movie={movie} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

export default Row;