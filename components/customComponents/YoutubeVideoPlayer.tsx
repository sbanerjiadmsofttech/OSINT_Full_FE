"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type Props = {
  src: string; // YouTube URL or ID
  className?: string;
  posterQuality?: "hqdefault" | "mqdefault" | "sddefault" | "maxresdefault";
  autoplay?: boolean; // Auto play video on render
};

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

function extractVideoId(input: string) {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{6,}$/.test(trimmed) && !trimmed.includes("http"))
    return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) return url.pathname.replace("/", "");
    const v = url.searchParams.get("v");
    if (v) return v;
    const parts = url.pathname.split("/").filter(Boolean);
    const i = parts.indexOf("embed");
    if (i >= 0 && parts[i + 1]) return parts[i + 1];
    const s = parts.indexOf("shorts");
    if (s >= 0 && parts[s + 1]) return parts[s + 1];
  } catch {}
  return null;
}

export default function YouTubeCustomPlayer({
  src,
  className,
  posterQuality = "hqdefault",
  autoplay = false,
}: Props) {
  const videoId = useMemo(() => extractVideoId(src), [src]);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<any>(null);
  const rafRef = useRef<number | null>(null);

  const [apiReady, setApiReady] = useState(false);
  const [booted, setBooted] = useState(autoplay); // create player after click or on autoplay
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(100);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [seeking, setSeeking] = useState(false);

  // Load IFrame API once
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.YT?.Player) {
      setApiReady(true);
      return;
    }
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);
    window.onYouTubeIframeAPIReady = () => setApiReady(true);
  }, []);

  // Auto-boot player when autoplay is enabled and API is ready
  useEffect(() => {
    if (autoplay && apiReady && videoId && !booted) {
      setBooted(true);
    }
  }, [autoplay, apiReady, videoId, booted]);

  // Create player only after user clicks poster
  useEffect(() => {
    if (!booted || !apiReady || !videoId || !mountRef.current) return;

    playerRef.current = new window.YT.Player(mountRef.current, {
      videoId,
      playerVars: {
        // Hide YouTube UI as much as allowed
        controls: 0, // we’ll use our own controls
        modestbranding: 1, // minimizes watermark, can't remove it fully
        rel: 0, // no unrelated videos at end
        iv_load_policy: 3, // hide annotations
        playsinline: 1,
        // enablejsapi is implied by iframe API
      },
      events: {
        onReady: (e: any) => {
          setReady(true);
          setDuration(e.target.getDuration() || 0);
          e.target.setVolume(volume);
          e.target.playVideo(); // plays immediately after click (user gesture)
        },
        onStateChange: (e: any) => {
          setPlaying(e.data === 1);
        },
      },
    });

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [booted, apiReady, videoId]);

  // Progress loop
  useEffect(() => {
    const tick = () => {
      const p = playerRef.current;
      if (p && ready && !seeking) {
        const t = p.getCurrentTime?.();
        const d = p.getDuration?.();
        if (Number.isFinite(t)) setCurrent(t);
        if (Number.isFinite(d)) setDuration(d);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [ready, seeking]);

  const format = (s: number) => {
    if (!Number.isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${sec}`;
  };

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p) return;
    const st = p.getPlayerState?.();
    if (st !== 1) p.playVideo();
    else p.pauseVideo();
  };

  const onSeekStart = () => setSeeking(true);
  const onSeekEnd = (val: number) => {
    const p = playerRef.current;
    if (p && ready) p.seekTo(val, true);
    setCurrent(val);
    setSeeking(false);
  };

  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) return;
    if (muted) {
      p.unMute();
      setMuted(false);
    } else {
      p.mute();
      setMuted(true);
    }
  };

  const onVolume = (v: number) => {
    const p = playerRef.current;
    setVolume(v);
    if (p && ready) p.setVolume(v);
    if (v === 0 && !muted) {
      p.mute();
      setMuted(true);
    } else if (v > 0 && muted) {
      p.unMute();
      setMuted(false);
    }
  };

  const requestFullscreen = () => {
    const el = mountRef.current?.parentElement;
    if (!el) return;
    if (!document.fullscreenElement) el.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  if (!videoId) {
    return <div className={className}>Invalid YouTube link</div>;
  }

  const poster = `https://i.ytimg.com/vi/${videoId}/${posterQuality}.jpg`;

  return (
    <div className={`w-full ${className ?? ""}`}>
      <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden">
        {/* 1) Poster overlay shown BEFORE player is created */}
        {!booted && (
          <button
            aria-label="Play video"
            className="absolute inset-0 flex items-center justify-center"
            onClick={() => setBooted(true)}
          >
            <img
              src={poster}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              loading="lazy"
            />
            {/* Your custom play button */}
            <span className="relative z-10 px-5 py-3 rounded-full bg-fuchsia-600 text-white text-sm shadow-lg">
              Sikh Channel
            </span>
          </button>
        )}

        {/* 2) The actual YouTube iframe mount point (appears AFTER click) */}
        <div ref={mountRef} className="absolute inset-0" />
      </div>

      {/* Custom controls */}
      {booted && (
        <div className="mt-3 flex flex-col gap-2 select-none">
          <div className="flex items-center gap-2">
            <span className="text-xs tabular-nums w-10 text-right">
              {format(current)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={current}
              onMouseDown={onSeekStart}
              onTouchStart={onSeekStart}
              onChange={(e) => setCurrent(Number(e.target.value))}
              onMouseUp={(e) =>
                onSeekEnd(Number((e.target as HTMLInputElement).value))
              }
              onTouchEnd={(e) =>
                onSeekEnd(Number((e.target as HTMLInputElement).value))
              }
              className="w-full"
            />
            <span className="text-xs tabular-nums w-10">
              {format(duration)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              disabled={!ready}
              className="px-3 py-1 rounded-lg bg-neutral-800 text-white text-sm disabled:opacity-50"
            >
              {playing ? "Pause" : "Play"}
            </button>

            <button
              onClick={toggleMute}
              disabled={!ready}
              className="px-3 py-1 rounded-lg bg-neutral-800 text-white text-sm disabled:opacity-50"
            >
              {muted ? "Unmute" : "Mute"}
            </button>

            <div className="flex items-center gap-2 ml-2">
              <span className="text-xs w-8">{volume}%</span>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={volume}
                onChange={(e) => onVolume(Number(e.target.value))}
              />
            </div>

            <button
              onClick={requestFullscreen}
              className="ml-auto px-3 py-1 rounded-lg bg-neutral-800 text-white text-sm"
            >
              Fullscreen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
