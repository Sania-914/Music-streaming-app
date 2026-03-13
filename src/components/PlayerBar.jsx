import { useAudio } from "../context/AudioContext";

const PlayerBar = () => {
  const { currentTrack, isPlaying, togglePlay, audioRef, volume, setVolume } = useAudio();

  if (!currentTrack) return null;

  return (
    <div className="player-bar fixed bottom-0 w-full p-4 bg-gray-900 text-white flex items-center justify-between">
      <div>
        <div className="font-bold">{currentTrack.name}</div>
        <div className="text-sm">{currentTrack.artist}</div>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={togglePlay} className="px-3 py-1 bg-gray-700 rounded">
          {isPlaying ? "Pause" : "Play"}
        </button>
        <input
          type="range"
          min="0"
          max={audioRef.current.duration || 0}
          value={audioRef.current.currentTime || 0}
          onChange={(e) => (audioRef.current.currentTime = e.target.value)}
          className="w-32"
        />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            audioRef.current.volume = parseFloat(e.target.value);
          }}
          className="w-24"
        />
      </div>
    </div>
  );
};

export default PlayerBar;