"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const tracks = [
  {
    title: "Truth In The Lies",
    artist: "Central Cee",
    type: "Single",
    src: "/music/Central_Ceeft.Lil_Durk_-_Truth_In_The_Lies_feat._Lil_Durk_vqMusic_(mp3.pm).mp3",
    cover: "/music/cc.jpg",
  },
  {
    title: "RainDance",
    artist: "Dave",
    type: "Single",
    src: "/music/Dave_-_Raindance_Feat._Tems_(mp3.pm).mp3",
    cover: "/music/dave.jpg",
  },
  {
    title: "WAIT FOR U",
    artist: "Future",
    type: "Single",
    src: "/music/Future_Ft_Drake_Tems_-_Wait_For_U_Offblogmedia.com.mp3",
    cover: "/music/future.jpg",
  },
  {
    title: "Nevada",
    artist: "YoungBoy Never Broke Again",
    type: "Single",
    src: "/music/NBA_Youngboy_-_Nevada_(mp3.pm).mp3",
    cover: "/music/nba.jpg",
  },
  {
    title: "Sprinter",
    artist: "Central Cee & Dave",
    type: "Single",
    src: "/music/dave_central_cee_-_sprinter_(mp3.pm).mp3",
    cover: "/music/King%20von.jpg",
  },
];

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [activeTrack, setActiveTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shouldPlay, setShouldPlay] = useState(false);
  const [playRequest, setPlayRequest] = useState(0);
  const [playerMessage, setPlayerMessage] = useState("");

  const currentTrack = tracks[activeTrack];

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.load();
    setProgress(0);

    if (!shouldPlay) {
      return;
    }

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        setPlayerMessage("");
      } catch {
        setIsPlaying(false);
        setPlayerMessage("File audio belum ditemukan di folder public/music.");
      }
    };

    playAudio();
  }, [activeTrack, playRequest, shouldPlay]);

  const playTrack = (index = activeTrack) => {
    setActiveTrack(index);
    setShouldPlay(true);
    setPlayRequest((request) => request + 1);
  };

  const togglePlay = async () => {
    if (!audioRef.current) {
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      setShouldPlay(false);
      return;
    }

    setShouldPlay(true);
    setPlayRequest((request) => request + 1);
  };

  const goToTrack = (direction) => {
    const nextTrack = (activeTrack + direction + tracks.length) % tracks.length;
    playTrack(nextTrack);
  };

  const updateProgress = () => {
    const audio = audioRef.current;

    if (!audio || !audio.duration) {
      setProgress(0);
      return;
    }

    setProgress((audio.currentTime / audio.duration) * 100);
  };

  return (
    <div className="music-player reveal-up delay-2">
      <div className="album-shelf" aria-label="Daftar album musik favorit">
        {tracks.map((track, index) => {
          const isActive = index === activeTrack;

          return (
            <button
              className={isActive ? "album-card active" : "album-card"}
              key={track.src}
              onClick={() => playTrack(index)}
              type="button"
            >
              <span className="album-cover">
                <Image
                  src={track.cover}
                  alt={`Cover ${track.title}`}
                  width={220}
                  height={220}
                />
                <span className="album-shine" />
                <span className="explicit-badge">PARENTAL</span>
                <span className="play-float" aria-hidden="true">
                  <span />
                </span>
              </span>
              <strong>{track.title}</strong>
              <em>{track.artist} - {track.type}</em>
            </button>
          );
        })}
      </div>

      <div className="compact-now-playing">
        <div>
          <p className="player-label">Now Playing</p>
          <h3>{currentTrack.title}</h3>
          <p>{currentTrack.artist}</p>
          {playerMessage ? <p className="player-message">{playerMessage}</p> : null}
        </div>
        <div className="player-controls" aria-label="Kontrol pemutar musik">
          <button type="button" onClick={() => goToTrack(-1)} aria-label="Lagu sebelumnya">
            Prev
          </button>
          <button type="button" className="play-button" onClick={togglePlay}>
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={() => goToTrack(1)} aria-label="Lagu berikutnya">
            Next
          </button>
        </div>
      </div>

      <div className="progress-bar" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={updateProgress}
        onEnded={() => goToTrack(1)}
        onError={() => {
          if (!shouldPlay) {
            return;
          }

          setIsPlaying(false);
          setPlayerMessage("File audio belum ditemukan di folder public/music.");
        }}
        onPause={() => setIsPlaying(false)}
        onPlay={() => {
          setIsPlaying(true);
          setPlayerMessage("");
        }}
        preload="metadata"
      />
    </div>
  );
}
