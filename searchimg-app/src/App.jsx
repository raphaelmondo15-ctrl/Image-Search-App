import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import SearchResults from "./pages/SearchResults";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search/:term" element={<SearchResults />} />
    </Routes>
  );
}

export default App;