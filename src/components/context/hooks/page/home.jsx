import { useState } from "react";
import SearchBar from "../components/SearchBar";
import "../styles/App.css";

function Home() {
  const [query, setQuery] = useState("");

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />
      {query ? (
        <p className="home__results">
          Showing results for: <strong>{query}</strong>
        </p>
      ) : (
        <p className="home__placeholder">
          Start searching to explore countries.
        </p>
      )}
    </div>
  );
}

export default Home;
