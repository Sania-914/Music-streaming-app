import { v4 as uuid } from "uuid";

export const tracks = [
  { id: uuid(), name: "Sunflower", artist: "Post Malone", url: "/tracks/sunflower.mp3" },
  { id: uuid(), name: "Blinding Lights", artist: "The Weeknd", url: "/tracks/blindinglights.mp3" },
  { id: uuid(), name: "Levitating", artist: "Dua Lipa", url: "/tracks/levitating.mp3" },
  { id: uuid(), name: "Peaches", artist: "Justin Bieber", url: "/tracks/peaches.mp3" },
];

export const albums = [
  { id: uuid(), name: "Hollywood's Bleeding", artist: "Post Malone", tracks: [tracks[0]] },
  { id: uuid(), name: "After Hours", artist: "The Weeknd", tracks: [tracks[1]] },
  { id: uuid(), name: "Future Nostalgia", artist: "Dua Lipa", tracks: [tracks[2]] },
];

export const playlists = [
  { id: uuid(), name: "Top Hits 2026", tracks: [tracks[0], tracks[1]] },
  { id: uuid(), name: "Chill Vibes", tracks: [tracks[2], tracks[3]] },
];