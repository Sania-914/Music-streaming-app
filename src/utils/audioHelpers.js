export const shuffleArray = (arr) => arr.sort(() => Math.random() - 0.5);

export const addToQueue = (queue, track) => [...queue, track];

export const playNext = (queue, currentTrack, nextTrack) => {
  const index = queue.findIndex((t) => t.id === currentTrack.id);
  const newQueue = [...queue];
  newQueue.splice(index + 1, 0, nextTrack);
  return newQueue;
};