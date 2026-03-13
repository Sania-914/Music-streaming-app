import { Link } from "react-router-dom";

const AlbumCard = ({ album }) => (
  <Link to={`/album/${album.id}`}>
    <div className="p-4 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer">
      <div className="font-bold">{album.name}</div>
      <div className="text-sm">{album.artist}</div>
    </div>
  </Link>
);

export default AlbumCard;