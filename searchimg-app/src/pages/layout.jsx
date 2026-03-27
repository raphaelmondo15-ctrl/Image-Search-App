// import { Outlet, useNavigate } from "react-router-dom";
// import SearchBar from "../components/SearchBar";

// const Layout = ({ children }) => {
//   const navigate = useNavigate();

//   const handleSearch = (term) => {
//     if (!term.trim()) return;
//     navigate(`/search/${encodeURIComponent(term)}`);
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       <header className="p-6 flex justify-center">
//         <SearchBar onSearch={handleSearch} />
//       </header>

//       <main>
//         <Outlet />
//         {children}
//       </main>
//     </div>
//   );
// };

// export default Layout;