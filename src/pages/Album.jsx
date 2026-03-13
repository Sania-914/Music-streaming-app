import { useParams } from "react-router-dom";
import { albums } from "../utils/sampleData";
import TrackList from "../components/TrackList";

const Album = () => {
  const { id } = useParams();
  const album = albums.find((a) => a.id === id);

  if (!album) return <div className="p-6">Album not found</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{album.name}</h1>
      <h2 className="text-xl mb-4">{album.artist}</h2>
      <TrackList tracks={album.tracks} />
    </div>
  );
};

export default Album;