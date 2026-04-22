/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SnakeGame } from './components/SnakeGame.tsx';
import { MusicPlayer } from './components/MusicPlayer.tsx';
import { Trophy, Gamepad2, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden font-sans">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0f172a_0%,#020617_100%)]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl px-6 py-12 flex flex-col lg:flex-row items-center justify-center gap-12">
        
        {/* Left Stats Section */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-6 lg:w-1/4 order-2 lg:order-1"
        >
          <div className="glass p-6 rounded-2xl border-cyan-500/30">
            <div className="flex items-center gap-3 text-cyan-400 mb-4 uppercase tracking-tighter font-display">
              <Trophy size={18} />
              <span>Session Score</span>
            </div>
            <div className="text-6xl font-display neon-text-cyan">
              {score.toString().padStart(4, '0')}
            </div>
          </div>

          <div className="glass p-6 rounded-2xl border-white/5">
            <div className="flex items-center gap-3 text-white/40 mb-4 uppercase tracking-tighter font-display text-xs">
              <Info size={14} />
              <span>Controls</span>
            </div>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center text-white/60">
                <span>MOVEMENT</span>
                <span className="text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded">ARROWS</span>
              </div>
              <div className="flex justify-between items-center text-white/60">
                <span>RESET</span>
                <span className="text-pink-400 bg-pink-950 px-2 py-0.5 rounded">AUTO</span>
              </div>
              <div className="flex justify-between items-center text-white/60">
                <span>MUSIC</span>
                <span className="text-white bg-white/10 px-2 py-0.5 rounded">BOTTOM BAR</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Center Game Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-8 order-1 lg:order-2"
        >
          <div className="relative">
             <div className="flex items-center justify-center gap-4 mb-4">
               <Gamepad2 className="text-cyan-500" />
               <h1 className="text-3xl font-display uppercase tracking-[0.2em] neon-text-cyan">
                 RHYTHM SNAKE
               </h1>
             </div>
             <SnakeGame onScoreUpdate={setScore} isPaused={!isPlaying} />
          </div>
          
          <div className="hidden lg:block w-full">
            <MusicPlayer onPlayStateChange={setIsPlaying} />
          </div>
        </motion.div>

        {/* Mobile Music Player / Right Spacing */}
        <div className="lg:hidden w-full order-3">
          <MusicPlayer onPlayStateChange={setIsPlaying} />
        </div>

        {/* Header Decals */}
        <div className="absolute top-8 left-8 hidden xl:block">
          <div className="font-mono text-[10px] text-white/20 tracking-[0.5em] uppercase">
            Protocol: 8.4.2 // NEON_CORE
          </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden xl:block">
           <div className="font-mono text-[10px] text-white/20 tracking-[0.5em] uppercase">
            AI_STUDIO_APP_V1.0
          </div>
        </div>

      </div>
    </div>
  );
}

