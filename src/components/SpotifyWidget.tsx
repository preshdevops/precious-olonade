"use client";

import { useEffect, useState } from "react";

interface Track {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  albumArt?: string;
  url?: string;
}

export default function SpotifyWidget() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    const load = () =>
      fetch("/api/spotify")
        .then((r) => (r.ok ? r.json() : null))
        .then(setTrack)
        .catch(() => setTrack(null));
    load();
    const id = setInterval(load, 15000);
    return () => clearInterval(id);
  }, []);

  if (!track?.title) return null;

  return (
    <a href={track.url} target="_blank" rel="noopener noreferrer" className="flex max-w-full items-center gap-3 rounded-2xl border border-line p-3 pr-5 hover:border-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={track.albumArt || "/spotify-placeholder.png"} alt="" width={48} height={48} className="size-12 rounded-lg object-cover" />
      <span className="min-w-0 text-sm">
        <span className="block text-soft">{track.isPlaying ? "Listening now" : "Last played"}</span>
        <span className="block truncate font-medium">{track.title}, {track.artist}</span>
      </span>
    </a>
  );
}
