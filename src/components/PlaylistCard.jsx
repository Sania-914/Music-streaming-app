import { Link } from "react-router-dom";

const PlaylistCard = ({ playlist }) => (
  <Link to={`/playlist/${playlist.id}`}>
    <div className="p-4 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer">
      <div className="font-bold">{playlist.name}</div>
      <div className="text-sm">{playlist.tracks.length} tracks</div>
    </div>
  </Link>
);

export default PlaylistCard;