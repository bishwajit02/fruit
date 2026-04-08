import { useState, useEffect } from "react";

export default function SearchBox({ onSearch }) {
  const [input, setInput] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (input.length >= 2) {
        onSearch(input);
      } else {
        onSearch(""); // clear results
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [input]);

  return (
    <input
      type="text"
      placeholder="Search ..."
      value={input}
      onChange={(e) => setInput(e.target.value)}
      className="flex border-2 rounded-sm p-3 w-64"
    />
  );
}
