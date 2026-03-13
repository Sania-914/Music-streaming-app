import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AudioProvider } from "./context/AudioContext";
import PlayerBar from "./components/PlayerBar";
import Home from "./pages/Home";
import Album from "./pages/Album";
import Playlist from "./pages/Playlist";
import Search from "./pages/Search";

function App() {
  return (
    <AudioProvider>
      <BrowserRouter>
        {/* Header */}
        <header className="bg-gray-900 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Music Stream</h1>
          <nav className="space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/search" className="hover:underline">Search</Link>
          </nav>
        </header>

        {/* Main Routes */}
        <main className="pb-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/album/:id" element={<Album />} />
            <Route path="/playlist/:id" element={<Playlist />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </main>

        {/* Persistent Player */}
        <PlayerBar />
      </BrowserRouter>
    </AudioProvider>
  );
}

export default App;