import { useState } from "react";
import { tracks } from "../utils/sampleData";
import TrackList from "../components/TrackList";
import SearchBar from "../components/SearchBar";

const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTracks = tracks.filter(
    (track) =>
      track.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      track.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Search</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <TrackList tracks={filteredTracks} />
    </div>
  );
};

export default Search;