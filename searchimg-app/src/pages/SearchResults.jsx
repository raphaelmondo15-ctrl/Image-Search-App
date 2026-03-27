import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchImages } from "../api";
import ImageGrid from "../components/ImageGrid";
import Loader from "../components/Loader";

const SearchResults = () => {
  const { term } = useParams();
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchImages = async (pageNumber = 1) => {
    setLoading(true);
    const results = await searchImages(term, pageNumber);
    if (pageNumber === 1) {
      setImages(results); // first page replaces
    } else {
      setImages((prev) => [...prev, ...results]); // append next page
    }
    setLoading(false);
  };

  useEffect(() => {
    setPage(1); // reset page on new search
    fetchImages(1);
  }, [term]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchImages(nextPage);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Results for: {term}</h2>

      {loading && page === 1 ? (
        <Loader />
      ) : (
        <>
          <ImageGrid images={images} />
          {images.length > 0 && (
            <div className="flex justify-center mt-6">
              <button
                onClick={handleLoadMore}
                className="px-6 py-2 bg-gray-100 rounded hover:bg-gray-200 transition"
              >
                Load More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchResults;