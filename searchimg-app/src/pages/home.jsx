import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import ImageGrid from "../components/ImageGrid";
import Loader from "../components/Loader";
import { searchImages } from "../api";

const Home = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch default images when Home loads
  useEffect(() => {
    const fetchDefaultImages = async () => {
      setLoading(true);
      const results = await searchImages("popular"); // default query
      setImages(results);
      setLoading(false);
    };

    fetchDefaultImages();
  }, []);

  const handleSearch = (term) => {
    if (!term.trim()) return;
    navigate(`/search/${encodeURIComponent(term)}`);
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-white p-6">
      <h1 className="text-5xl font-bold mb-8">Image Search</h1>
      <SearchBar onSearch={handleSearch} />

      <h2 className="text-xl font-semibold mt-12 mb-4">Trending Images</h2>

      {loading ? <Loader /> : <ImageGrid images={images} />}
    </div>
  );
};

export default Home;