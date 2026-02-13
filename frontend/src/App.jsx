import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleSearch() {
    setError("");
    setResult(null);

    if (!query.trim()) {
      setError("Please enter something");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/search?q=${query}`
      );

      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("Backend not reachable");
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Wikipedia Search</h1>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search Wikipedia..."
        style={{ padding: 8, width: 300 }}
      />

      <button
        onClick={handleSearch}
        style={{ marginLeft: 10, padding: 8 }}
      >
        Search
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 20 }}>
          <h2>{result.title}</h2>
          <p>{result.content}</p>

          {result.url && (
            <a href={result.url} target="_blank" rel="noreferrer">
              Read on Wikipedia
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
