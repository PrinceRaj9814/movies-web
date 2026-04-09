import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import Row from "./Components/Row";
import MovieDetails from "./Components/MovieDetails";
import "./App.css";

const API_KEY = "dd7040bdd52de189aefbd77e36a98659";

function App() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
    )
      .then((res) => res.json())
      .then((data) => {
        setTrending(data.results || []);
      });

    fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
    )
      .then((res) => res.json())
      .then((data) => {
        setPopular(data.results || []);
      });
  }, []);

  const handleSearch = (query) => {
    if (!query.trim()) return;

    fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
    )
      .then((res) => res.json())
      .then((data) => {
        setSearchResults(data.results || []);
      });
  };

  const heroMovie =
    searchResults.length > 0 ? searchResults[0] : trending[0];

  return (
    <div className="app">
      <Navbar onSearch={handleSearch} />

      {selectedMovie ? (
        <MovieDetails
          movie={selectedMovie}
          goBack={() => setSelectedMovie(null)}
        />
      ) : (
        <>
          {heroMovie && (
            <div
              className="hero"
              style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original/${heroMovie.backdrop_path})`,
              }}
            >
              <div className="hero-content">
                <h1>{heroMovie.title}</h1>
                <button onClick={() => setSelectedMovie(heroMovie)}>
                  ▶ Play
                </button>
              </div>
            </div>
          )}

          {searchResults.length > 0 && (
            <Row
              title="Search Results"
              movies={searchResults}
              onSelect={setSelectedMovie}
            />
          )}

          <Row
            title="Trending Movies"
            movies={trending}
            onSelect={setSelectedMovie}
          />

          <Row
            title="Popular Movies"
            movies={popular}
            onSelect={setSelectedMovie}
          />
        </>
      )}
    </div>
  );
}

export default App;