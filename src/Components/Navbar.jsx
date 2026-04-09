import { useState } from "react";

function Navbar({ onSearch }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Searching:", input); 
    onSearch(input);
  };

  return (
    <div className="navbar">
      <h2>Moviesflix</h2>

      <form onSubmit={handleSubmit} className="search-box">
        <input
          type="text"
          placeholder="Search movies..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}

export default Navbar;