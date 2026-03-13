import AlbumCard from "../components/AlbumCard";
import PlaylistCard from "../components/PlayListCard";
import { albums, playlists } from "../utils/sampleData";

const Home = () => (
  <div className="p-6">
    <h1 className="text-2xl font-bold mb-4">Albums</h1>
    <div className="grid grid-cols-3 gap-4 mb-6">
      {albums.map((album) => (
        <AlbumCard key={album.id} album={album} />
      ))}
    </div>

    <h1 className="text-2xl font-bold mb-4">Playlists</h1>
    <div className="grid grid-cols-3 gap-4">
      {playlists.map((playlist) => (
        <PlaylistCard key={playlist.id} playlist={playlist} />
      ))}
    </div>
  </div>
);

export default Home;