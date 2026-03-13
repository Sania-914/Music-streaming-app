import { useAudio } from "../context/AudioContext";

const TrackList = ({ tracks }) => {
  const { playTrack } = useAudio();

  return (
    <div className="flex flex-col gap-2">
      {tracks.map((track) => (
        <div
          key={track.id}
          className="flex justify-between items-center p-2 bg-gray-100 rounded hover:bg-gray-200 cursor-pointer"
        >
          <div>
            <div className="font-semibold">{track.name}</div>
            <div className="text-sm">{track.artist}</div>
          </div>
          <button onClick={() => playTrack(track)} className="px-2 py-1 bg-blue-500 text-white rounded">
            Play
          </button>
        </div>
      ))}
    </div>
  );
};

export default TrackList;