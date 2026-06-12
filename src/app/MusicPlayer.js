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
    src: "/music/Dave_Central_Cee_-_Sprinter_(mp3.pm).mp3",
    cover: "/music/cc2.jpg",
  },
];

const formatTime = (time) => {
  if (!Number.isFinite(time)) {
    return "0:00";
  }

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, "0");

  return `${minutes}:${seconds}`;
};

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [activeTrack, setActiveTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState("off");
  const [searchTerm, setSearchTerm] = useState("");
  const [shouldPlay, setShouldPlay] = useState(false);
  const [playRequest, setPlayRequest] = useState(0);
  const [playerMessage, setPlayerMessage] = useState("");

  const currentTrack = tracks[activeTrack];
  const filteredTracks = tracks
    .map((track, index) => ({ ...track, index }))
    .filter((track) => {
      const query = searchTerm.trim().toLowerCase();

      if (!query) {
        return true;
      }

      return `${track.title} ${track.artist} ${track.type}`
        .toLowerCase()
        .includes(query);
    });

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.load();
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);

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

  useEffect(() => {
    if (!audioRef.current) {
      return;
    }

    audioRef.current.volume = isMuted ? 0 : volume;
  }, [isMuted, volume]);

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

  const getNextTrack = (direction = 1) => {
    if (isShuffle && tracks.length > 1) {
      let randomTrack = activeTrack;

      while (randomTrack === activeTrack) {
        randomTrack = Math.floor(Math.random() * tracks.length);
      }

      return randomTrack;
    }

    return (activeTrack + direction + tracks.length) % tracks.length;
  };

  const goToTrack = (direction) => {
    playTrack(getNextTrack(direction));
  };

  const updateProgress = () => {
    const audio = audioRef.current;

    if (!audio || !audio.duration) {
      setProgress(0);
      setCurrentTime(0);
      return;
    }

    setProgress((audio.currentTime / audio.duration) * 100);
    setCurrentTime(audio.currentTime);
    setDuration(audio.duration);
  };

  const seekTrack = (event) => {
    const audio = audioRef.current;

    if (!audio || !duration) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const position = (event.clientX - bounds.left) / bounds.width;
    const nextTime = Math.min(Math.max(position, 0), 1) * duration;

    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
    setProgress((nextTime / duration) * 100);
  };

  const handleEnded = () => {
    const audio = audioRef.current;

    if (repeatMode === "one" && audio) {
      audio.currentTime = 0;
      playTrack(activeTrack);
      return;
    }

    if (repeatMode === "off" && activeTrack === tracks.length - 1 && !isShuffle) {
      setIsPlaying(false);
      setShouldPlay(false);
      setProgress(0);
      setCurrentTime(0);
      return;
    }

    goToTrack(1);
  };

  const cycleRepeatMode = () => {
    setRepeatMode((mode) => {
      if (mode === "off") {
        return "all";
      }

      if (mode === "all") {
        return "one";
      }

      return "off";
    });
  };

  return (
    <div className="music-player reveal-up delay-2">
      <div className="playlist-toolbar">
        <label className="playlist-search">
          <span>Cari lagu</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Judul atau artis"
          />
        </label>
        <div className="mode-controls" aria-label="Mode pemutar musik">
          <button
            type="button"
            className={isShuffle ? "mode-button active" : "mode-button"}
            onClick={() => setIsShuffle((value) => !value)}
          >
            Shuffle
          </button>
          <button
            type="button"
            className={repeatMode !== "off" ? "mode-button active" : "mode-button"}
            onClick={cycleRepeatMode}
          >
            Repeat {repeatMode === "one" ? "1" : repeatMode === "all" ? "All" : "Off"}
          </button>
        </div>
      </div>

      <div className="album-shelf" aria-label="Daftar album musik favorit">
        {filteredTracks.map((track) => {
          const isActive = track.index === activeTrack;

          return (
            <button
              className={isActive ? "album-card active" : "album-card"}
              key={track.src}
              onClick={() => playTrack(track.index)}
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
        {!filteredTracks.length ? (
          <p className="empty-playlist">Lagu tidak ditemukan.</p>
        ) : null}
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

      <div className="time-row" aria-label="Durasi lagu">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
      <button
        className="progress-bar"
        type="button"
        onClick={seekTrack}
        aria-label="Geser posisi lagu"
      >
        <span style={{ width: `${progress}%` }} />
      </button>

      <div className="volume-row">
        <button
          type="button"
          className="mode-button"
          onClick={() => setIsMuted((value) => !value)}
        >
          {isMuted || volume === 0 ? "Mute" : "Sound"}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted ? 0 : volume}
          onChange={(event) => {
            setVolume(Number(event.target.value));
            setIsMuted(false);
          }}
          aria-label="Volume lagu"
        />
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={updateProgress}
        onLoadedMetadata={updateProgress}
        onEnded={handleEnded}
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
