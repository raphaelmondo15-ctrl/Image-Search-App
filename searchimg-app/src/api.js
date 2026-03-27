const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_KEY;

export const searchImages = async (query, page = 1, perPage = 12) => {
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${query}&page=${page}&per_page=${perPage}&client_id=${ACCESS_KEY}`
    );

    const data = await res.json();
    return data.results;
  } catch (err) {
    console.error(err);
    return [];
  }
};