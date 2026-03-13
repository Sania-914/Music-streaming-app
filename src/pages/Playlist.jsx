import { useParams } from "react-router-dom";
import { playlists } from "../utils/sampleData";
import TrackList from "../components/TrackList";

const Playlist = () => {
  const { id } = useParams();
  const playlist = playlists.find((p) => p.id === id);

  if (!playlist) return <div className="p-6">Playlist not found</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{playlist.name}</h1>
      <TrackList tracks={playlist.tracks} />
    </div>
  );
};

export default Playlist;