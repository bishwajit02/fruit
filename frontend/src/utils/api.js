const BASE_URL = "http://localhost:5000";

export const searchAPI = async (query, signal) => {
  const res = await fetch(`${BASE_URL}/search?q=${query}`, {
    signal, //  attach signal
  });

  if (!res.ok) {
    throw new Error("Network error");
  }

  return await res.json();
};