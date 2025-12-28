// Next, React
import { FC, useState } from "react";
import pkg from "../../../package.json";

// ❌ DO NOT EDIT ANYTHING ABOVE THIS LINE

export const HomeView: FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      {/* HEADER – fake Scrolly feed tabs */}
      <header className="flex items-center justify-center border-b border-white/10 py-3">
        <div className="flex items-center gap-2 rounded-full bg-white/5 px-2 py-1 text-[11px]">
          <button className="rounded-full bg-slate-900 px-3 py-1 font-semibold text-white">
            Feed
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Casino
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Kids
          </button>
        </div>
      </header>

      {/* MAIN – central game area (phone frame) */}
      <main className="flex flex-1 items-center justify-center px-4 py-3">
        <div className="relative aspect-[9/16] w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 shadow-[0_0_40px_rgba(56,189,248,0.35)]">
          {/* Fake “feed card” top bar inside the phone */}
          <div className="flex items-center justify-between px-3 py-2 text-[10px] text-slate-400">
            <span className="rounded-full bg-white/5 px-2 py-1 text-[9px] uppercase tracking-wide">
              Scrolly Game
            </span>
            <span className="text-[9px] opacity-70">#NoCodeJam</span>
          </div>

          {/* The game lives INSIDE this phone frame */}
          <div className="flex h-[calc(100%-26px)] flex-col items-center justify-start px-3 pb-3 pt-1">
            <GameSandbox />
          </div>
        </div>
      </main>

      {/* FOOTER – tiny version text */}
      <footer className="flex h-5 items-center justify-center border-t border-white/10 px-2 text-[9px] text-slate-500">
        <span>Scrolly · v{pkg.version}</span>
      </footer>
    </div>
  );
};

// ✅ THIS IS THE ONLY PART YOU EDIT FOR THE JAM
// Replace this entire GameSandbox component with the one AI generates.
// Keep the name `GameSandbox` and the `FC` type.

const GameSandbox: FC = () => {
  const [status, setStatus] = useState<'menu' | 'playing' | 'won' | 'lost'>('menu');
  const [score, setScore] = useState(0);
  const [lane, setLane] = useState(1);
  const [obstacles, setObstacles] = useState<{ id: number; col: number; row: number; type: string }[]>([]);
  const [tick, setTick] = useState(0);

  const ROWS = 10;
  const PLAYER_ROW = 8;
  const WIN_SCORE = 50;
  const OBSTACLE_TYPES = ['🚧', '🪨', '🪵', '🌵'];

  const startGame = () => {
    setStatus('playing');
    setScore(0);
    setLane(1);
    setObstacles([]);
    setTick(0);
  };

  const handleTap = (targetLane: number) => {
    if (status !== 'playing') return;

    const nextTick = tick + 1;
    const nextScore = score + 1;

    let nextObstacles = obstacles
      .map((o) => ({ ...o, row: o.row + 1 }))
      .filter((o) => o.row <= ROWS + 1);

    if (nextScore < WIN_SCORE - 5 && Math.random() < 0.5) {
      const spawnCol = Math.floor(Math.random() * 3);
      if (!nextObstacles.some((o) => o.row === 0)) {
        nextObstacles.push({
          id: nextTick,
          col: spawnCol,
          row: 0,
          type: OBSTACLE_TYPES[Math.floor(Math.random() * OBSTACLE_TYPES.length)],
        });
      }
    }

    const collision = nextObstacles.find((o) => o.row === PLAYER_ROW && o.col === targetLane);

    if (collision) {
      setLane(targetLane);
      setObstacles(nextObstacles);
      setStatus('lost');
    } else {
      setLane(targetLane);
      setObstacles(nextObstacles);
      setScore(nextScore);
      setTick(nextTick);
      if (nextScore >= WIN_SCORE) setStatus('won');
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-900 select-none font-sans">
      <div className="absolute inset-0 flex">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`relative flex-1 border-r border-dashed border-white/10 ${i === 2 ? 'border-r-0' : ''}`}>
            <div className="absolute inset-0 z-10 active:bg-white/5 transition-colors" onClick={() => handleTap(i)} />
          </div>
        ))}
      </div>

      <div className="absolute top-4 left-0 right-0 z-20 flex justify-center pointer-events-none">
        <div className="rounded-full bg-black/50 px-4 py-1 text-xl font-bold text-white backdrop-blur-md">
          {score}m / {WIN_SCORE}m
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {score > WIN_SCORE - ROWS && (
          <div className="absolute w-full flex items-center justify-center transition-all duration-300"
            style={{ top: `${(WIN_SCORE - score + PLAYER_ROW) * (100 / ROWS)}%`, height: `${100 / ROWS}%` }}>
            <div className="w-full h-4 bg-yellow-400 opacity-80" />
          </div>
        )}

        {obstacles.map((o) => (
          <div key={o.id} className="absolute flex items-center justify-center text-3xl transition-all duration-200"
            style={{ top: `${o.row * (100 / ROWS)}%`, left: `${o.col * 33.33}%`, width: '33.33%', height: `${100 / ROWS}%` }}>
            {o.type}
          </div>
        ))}

        <div className={`absolute flex items-center justify-center text-4xl transition-all duration-200 ${status === 'lost' ? 'scale-150 grayscale' : 'scale-100'}`}
          style={{ top: `${PLAYER_ROW * (100 / ROWS)}%`, left: `${lane * 33.33}%`, width: '33.33%', height: `${100 / ROWS}%` }}>
          {status === 'lost' ? '💥' : '🏎️'}
        </div>
      </div>

      {!['playing'].includes(status) && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-6 text-center">
          <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2">
            {status === 'menu' ? 'TAP RACER' : status === 'won' ? 'FINISH!' : 'CRASHED!'}
          </h1>
          <p className="text-slate-300 mb-6 text-sm">
            {status === 'menu' ? 'Tap lanes to move & dodge!' : status === 'won' ? `Perfect! Score: ${score}` : `Score: ${score}m`}
          </p>
          <button onClick={startGame} className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-3 text-lg font-bold text-white shadow-lg active:scale-95 transition-transform">
            {status === 'menu' ? 'START ENGINE' : 'RACE AGAIN'}
          </button>
        </div>
      )}
    </div>
  );
};
