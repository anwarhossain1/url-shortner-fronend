import { useState } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) {
      setError("Please enter a URL");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      // Simulate API call - replace with your actual API endpoint
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error("Failed to shorten URL");
      }

      const data = await response.json();
      setShortUrl(data.shortUrl);
      setSuccess(true);
    } catch (err) {
      setError("Failed to shorten URL. Please try again.");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    alert("URL copied to clipboard!");
  };

  const resetForm = () => {
    setUrl("");
    setShortUrl("");
    setError("");
    setSuccess(false);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>URL Shortener</h1>
        <p className="subtitle">
          Transform long URLs into short, shareable links
        </p>

        <form onSubmit={handleSubmit} className="url-form">
          <div className="input-group">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter your long URL here..."
              className="url-input"
              disabled={loading}
            />
            <button
              type="submit"
              className="shorten-btn"
              disabled={loading || !url.trim()}
            >
              {loading ? "Shortening..." : "Shorten URL"}
            </button>
          </div>
        </form>

        {error && <div className="error-message">{error}</div>}

        {success && shortUrl && (
          <div className="result-container">
            <h3>Your shortened URL:</h3>
            <div className="result-box">
              <input
                type="text"
                value={shortUrl}
                readOnly
                className="result-input"
              />
              <button onClick={copyToClipboard} className="copy-btn">
                Copy
              </button>
            </div>
            <button onClick={resetForm} className="new-url-btn">
              Shorten Another URL
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
