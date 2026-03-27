import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [term, setTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    if (!term.trim()) return; // Do nothing if input is empty
    onSearch(term); // Call the parent handler
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center w-full"
    >
      <input
        type="text"
        placeholder="Search images..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        className="w-[90%] max-w-xl px-6 py-3 rounded-full border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        className="px-6 py-2 mt-4 bg-gray-100 rounded hover:bg-gray-200 transition"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;