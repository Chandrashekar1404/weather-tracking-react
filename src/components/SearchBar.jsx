
import { useState } from "react";

function SearchBar({ onSearch }) {

  // Store input value
  const [city, setCity] = useState("");

  // Handle form submission
  function handleSubmit(event) {

    event.preventDefault();

    if (city.trim() === "") {
      return;
    }

    onSearch(city);

    setCity("");
  }

  return (

    <form
      onSubmit={handleSubmit}
      className="flex gap-3 w-full max-w-xl"
    >

      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(event) => setCity(event.target.value)}
        className="flex-1 px-5 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
      >
        Search
      </button>

    </form>

  );

}

export default SearchBar;
