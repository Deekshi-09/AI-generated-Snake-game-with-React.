import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthWave AI",
    url: "https://cdn.pixabay.com/audio/2022/03/15/audio_5b6e6ed4a5.mp3", // Lofi Hip Hop
    color: "#0ff"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "Digital Mind",
    url: "https://cdn.pixabay.com/audio/2022/02/22/audio_d0c6ff19bb.mp3", // Electronic
    color: "#f0f"
  },
  {
    id: 3,
    title: "Midnight Drive",
    artist: "Retro Glitch",
    url: "https://cdn.pixabay.com/audio/2021/11/24/audio_329616169a.mp3", // Synthwave
    color: "#0f0"
  }
];

export const MusicPlayer: React.FC<{ onPlayStateChange: (isPlaying: boolean) => void }> = ({ onPlayStateChange }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    onPlayStateChange(isPlaying);
  }, [isPlaying, onPlayStateChange]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play();
    }
  }, [currentTrackIndex, isPlaying]);

  return (
    <div className="glass p-6 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      {/* Visualizer Effect (Dummy) */}
      <div className="flex justify-center items-end gap-1 h-12 mb-6">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              height: isPlaying ? [10, Math.random() * 40 + 10, 10] : 10,
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.05,
            }}
            className="w-1 rounded-full"
            style={{ backgroundColor: currentTrack.color }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentTrack.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-center mb-6"
        >
          <h3 className="text-2xl font-display uppercase tracking-widest mb-1" style={{ color: currentTrack.color }}>
            {currentTrack.title}
          </h3>
          <p className="text-white/40 font-mono text-sm">{currentTrack.artist}</p>
        </motion.div>
      </AnimatePresence>

      <div className="relative h-1 bg-white/10 rounded-full mb-8 overflow-hidden">
        <motion.div
          className="absolute h-full left-0 top-0 rounded-full"
          style={{ backgroundColor: currentTrack.color, width: `${progress}%` }}
          transition={{ type: 'spring', damping: 20 }}
        />
      </div>

      <div className="flex items-center justify-between">
        <button className="text-white/40 hover:text-white transition-colors">
          <Volume2 size={20} />
        </button>
        
        <div className="flex items-center gap-6">
          <button onClick={prevTrack} className="p-2 text-white/60 hover:text-white transition-all transform active:scale-95">
            <SkipBack size={28} />
          </button>
          
          <button
            onClick={togglePlay}
            className="w-16 h-16 rounded-full flex items-center justify-center bg-white text-black hover:scale-105 transition-all shadow-xl"
            style={{ boxShadow: `0 0 20px ${currentTrack.color}80` }}
          >
            {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
          </button>
          
          <button onClick={nextTrack} className="p-2 text-white/60 hover:text-white transition-all transform active:scale-95">
            <SkipForward size={28} />
          </button>
        </div>

        <button className="text-white/40 hover:text-white transition-colors">
          <Music size={20} />
        </button>
      </div>
    </div>
  );
};
