import React, { useState } from "react";

const App = () => {
  const [prompt, setPrompt] = useState("");
  const [genre, setGenre] = useState("");
  const [count, setCount] = useState(1);
  const [extra, setExtra] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const genres = [
    "Romance",
    "Thriller",
    "Fantasy",
    "Mystery",
    "Adventure",
    "Science Fiction",
    "Horror",
    "Historical",
    "Motivational",
  ];

  const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  // Generate Images (now powered by Unsplash)
  const generateImages = async () => {
    if (!prompt) return alert("Please enter a keyword or description");
    setLoading(true);
    setImages([]);

    const query = `${genre ? genre + " book cover, " : ""}${prompt}${
      extra ? ", " + extra : ""
    }`;

    try {
      const response = await fetch(
        `http://localhost:5000/api/search?q=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch images");
      }

      const data = await response.json();

      // Limit results to selected count
      const limitedImages = (data.images || []).slice(0, count);

      setImages(limitedImages);
    } catch (error) {
      console.error("Error fetching images:", error);
      alert("Error fetching images. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (url) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = "poster-image.jpg";
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center py-10 px-4">
      {/* Header */}
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
        FUN <span className="text-purple-700">SiZe</span>
      </h1>
      <p className="text-gray-600 mb-8 text-center max-w-xl">
        Generate poster design ideas from real-world inspiration.
      </p>

      {/* Input Form */}
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-md p-6 mb-10">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Keyword Input */}
          <input
            type="text"
            placeholder="Enter keywords (e.g. love, war, peace)"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-purple-500 outline-none"
          />

          {/* Genre Dropdown */}
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-purple-500 outline-none"
          >
            <option value="">Select genre</option>
            {genres.map((g, i) => (
              <option key={i} value={g}>
                {g}
              </option>
            ))}
          </select>

          {/* Count Dropdown */}
          <select
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-purple-500 outline-none"
          >
            {counts.map((num) => (
              <option key={num} value={num}>
                {num} Image{num > 1 && "s"}
              </option>
            ))}
          </select>

          {/* Extra Input */}
          <input
            type="text"
            placeholder="Optional: Add extra details (lighting, style, etc.)"
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        <div className="text-center mt-6">
          <button
            onClick={generateImages}
            disabled={loading}
            className="bg-purple-800 text-white px-6 py-3 rounded-md font-medium transition-all duration-200 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Images"}
          </button>
        </div>
      </div>

      {/* Images Grid */}
      <div className="w-full max-w-5xl">
        {images.length > 0 && (
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Generated Results
          </h2>
        )}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-200"
            >
              <img
                src={img.url}
                alt={img.description || "Generated design"}
                className="w-full h-56 object-cover"
              />
              <div className="p-3 text-center">
                <button
                  onClick={() => handleDownload(img.full || img.url)}
                  className="bg-black text-white px-4 py-2 text-sm font-medium rounded-md hover:bg-gray-800"
                >
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex flex-col items-center mt-8">
          <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-purple-600 mt-3 font-medium">
            Finding your perfect design ideas...
          </p>
        </div>
      )}
    </div>
  );
};

export default App;
