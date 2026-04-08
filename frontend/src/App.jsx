import { useState, useRef } from "react";
import SearchBox from "./components/SearchBox";
import ResultsList from "./components/ResultsList";
import { searchAPI } from "./utils/api";

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const controllerRef = useRef(null); //  holds current controller

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }

    // Cancel previous request
    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const data = await searchAPI(query, controller.signal);

      setResults(data);
      setLoading(false);
    } catch (err) {
      if (err.name === "AbortError") {
        // expected → ignore silently
        return;
      }

      setError("Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center mt-10 p-[20px]">
      <h2 className="flex flex-col font-semibold text-3xl mb-4">Live Search</h2>

      <SearchBox onSearch={handleSearch} />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && !error && results.length === 0 && (
        <p className="flex flex-col mt-2">No results found</p>
      )}

      <ResultsList results={results} />
    </div>
  );
}

export default App;
