import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, RotateCcw, Play, Trophy, Cpu, Layers, Bot, Zap } from 'lucide-react';

/* ============================================================================
   GAME 1: MQTT PACKET ROUTER (IoT Sequence & Latency Memory Game)
   ============================================================================ */
const IOT_NODES = [
  { id: 0, label: 'MQTT 5.0', sub: 'Broker', color: '#1885D8' },
  { id: 1, label: 'ZIGBEE 3.0', sub: 'Mesh', color: '#2E9E5B' },
  { id: 2, label: 'Z-WAVE', sub: 'Locks', color: '#F27BA5' },
  { id: 3, label: 'RS485 BUS', sub: 'Dimmers', color: '#F6B81D' },
];

const MqttPacketGame = () => {
  const [sequence, setSequence] = useState([]);
  const [playerStep, setPlayerStep] = useState(0);
  const [activeNode, setActiveNode] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'showing' | 'playing' | 'gameover'
  const [level, setLevel] = useState(0);
  const [bestLevel, setBestLevel] = useState(0);

  const playSequence = (seq) => {
    setStatus('showing');
    seq.forEach((nodeId, idx) => {
      setTimeout(() => {
        setActiveNode(nodeId);
        setTimeout(() => setActiveNode(null), 360);
        if (idx === seq.length - 1) {
          setTimeout(() => setStatus('playing'), 420);
        }
      }, (idx + 1) * 580);
    });
  };

  const startGame = () => {
    const first = [Math.floor(Math.random() * 4)];
    setSequence(first);
    setPlayerStep(0);
    setLevel(1);
    playSequence(first);
  };

  const handleNodeClick = (nodeId) => {
    if (status !== 'playing') return;
    setActiveNode(nodeId);
    setTimeout(() => setActiveNode(null), 220);

    if (sequence[playerStep] === nodeId) {
      const nextStep = playerStep + 1;
      if (nextStep === sequence.length) {
        const nextLevel = level + 1;
        setLevel(nextLevel);
        setBestLevel((b) => Math.max(b, level));
        const nextSeq = [...sequence, Math.floor(Math.random() * 4)];
        setSequence(nextSeq);
        setPlayerStep(0);
        setTimeout(() => playSequence(nextSeq), 450);
      } else {
        setPlayerStep(nextStep);
      }
    } else {
      setBestLevel((b) => Math.max(b, Math.max(0, level - 1)));
      setStatus('gameover');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1D1D1B]/20 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-0.5 bg-[#1885D8] text-white font-bold">LEVEL {level}</span>
          <span className="text-[#6E6A61] font-bold">BEST: {bestLevel}</span>
        </div>
        <button
          type="button"
          onClick={startGame}
          className="notebook-btn px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Play className="w-3 h-3" />
          {status === 'idle' || status === 'gameover' ? 'Start Route' : 'Restart'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {IOT_NODES.map((node) => {
          const isLit = activeNode === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => handleNodeClick(node.id)}
              disabled={status !== 'playing'}
              style={{
                backgroundColor: isLit ? node.color : '#FFFFFF',
                color: isLit ? '#FFFFFF' : '#1D1D1B',
              }}
              className="p-5 border border-[#1D1D1B] text-left transition-all cursor-pointer disabled:cursor-default relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase opacity-75">
                  {node.sub}
                </span>
                <span
                  className="w-3 h-3 rounded-full border border-[#1D1D1B]"
                  style={{ backgroundColor: node.color }}
                />
              </div>
              <div className="font-bold text-base sm:text-lg mt-2">{node.label}</div>
            </button>
          );
        })}
      </div>

      <div className="p-3 bg-[#EAE3D5] border border-[#1D1D1B]/25 font-mono text-[11px] flex items-center justify-between">
        <span>
          {status === 'idle' && 'Watch the MQTT signal sequence, then repeat the protocol order.'}
          {status === 'showing' && 'Routing signal packets... watch carefully!'}
          {status === 'playing' && `Your turn: tap step ${playerStep + 1} of ${sequence.length}`}
          {status === 'gameover' && `Packet collision at Level ${level}! Press Start Route to retry.`}
        </span>
        <span className="font-bold text-[#1885D8]">&lt; 18ms</span>
      </div>
    </div>
  );
};

/* ============================================================================
   GAME 2: FLUTTER STATE CATCHER (BLoC Catch & Dodge Reflex Arcade)
   ============================================================================ */
const TOKEN_TYPES = [
  { label: 'EmitState', points: 10, good: true, bg: '#2E9E5B' },
  { label: 'BlocEvent', points: 10, good: true, bg: '#1885D8' },
  { label: 'UseCase', points: 15, good: true, bg: '#F6B81D' },
  { label: 'NullBug', points: -15, good: false, bg: '#EE4B22' },
];

const FlutterCatcherGame = () => {
  const [running, setRunning] = useState(false);
  const [paddleX, setPaddleX] = useState(50);
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const paddleRef = useRef(50);

  useEffect(() => {
    paddleRef.current = paddleX;
  }, [paddleX]);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    const spawner = setInterval(() => {
      const tpl = TOKEN_TYPES[Math.floor(Math.random() * TOKEN_TYPES.length)];
      setItems((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).slice(2),
          x: 10 + Math.random() * 80,
          y: 0,
          ...tpl,
        },
      ]);
    }, 650);

    const physics = setInterval(() => {
      setItems((prev) => {
        const next = [];
        prev.forEach((it) => {
          const ny = it.y + 4.5;
          if (ny >= 80 && ny <= 94 && Math.abs(it.x - paddleRef.current) < 15) {
            setScore((s) => Math.max(0, s + it.points));
          } else if (ny < 98) {
            next.push({ ...it, y: ny });
          }
        });
        return next;
      });
    }, 65);

    return () => {
      clearInterval(timer);
      clearInterval(spawner);
      clearInterval(physics);
    };
  }, [running]);

  useEffect(() => {
    if (!running && score > 0) {
      setBestScore((b) => Math.max(b, score));
    }
  }, [running, score]);

  const startRound = () => {
    setScore(0);
    setTimeLeft(25);
    setItems([]);
    setPaddleX(50);
    setRunning(true);
  };

  const handleMouseMove = (e) => {
    if (!running) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setPaddleX(Math.max(10, Math.min(90, pct)));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1D1D1B]/20 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-0.5 bg-[#F6B81D] font-bold">SCORE: {score}</span>
          <span className="px-2.5 py-0.5 bg-[#1D1D1B] text-[#F3EFE6] font-bold">TIME: {timeLeft}s</span>
          <span className="text-[#6E6A61] font-bold">BEST: {bestScore}</span>
        </div>

        <button
          type="button"
          onClick={startRound}
          className="notebook-btn px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Play className="w-3 h-3" />
          {running ? 'Restart' : 'Play 25s'}
        </button>
      </div>

      {/* Playable Retro Monitor */}
      <div
        onMouseMove={handleMouseMove}
        className="relative h-64 bg-[#1D1D1B] border border-[#1D1D1B] overflow-hidden select-none cursor-crosshair"
      >
        {!running && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#1D1D1B]/85 text-[#F3EFE6] p-4 text-center space-y-2">
            <div className="font-mono text-xs text-[#F6B81D] uppercase font-bold">
              {timeLeft === 0 ? `ROUND COMPLETE • FINAL SCORE: ${score}` : 'MOVE MOUSE OR TAP ARROWS TO CATCH'}
            </div>
            <p className="font-mono text-[11px] text-[#EAE3D5] max-w-xs">
              Catch green/blue/yellow Flutter States (+10/+15). Dodge red NullBugs (-15)!
            </p>
            <button
              type="button"
              onClick={startRound}
              className="mt-2 px-4 py-1.5 bg-[#F6B81D] text-[#1D1D1B] font-mono text-xs font-bold uppercase cursor-pointer"
            >
              Start Catching
            </button>
          </div>
        )}

        {items.map((it) => (
          <div
            key={it.id}
            style={{
              left: `${it.x}%`,
              top: `${it.y}%`,
              backgroundColor: it.bg,
            }}
            className="absolute -translate-x-1/2 px-2 py-0.5 text-[10px] font-mono font-bold text-white border border-white/40 whitespace-nowrap"
          >
            {it.label}
          </div>
        ))}

        {/* BLoC Paddle */}
        <div
          style={{ left: `${paddleX}%` }}
          className="absolute bottom-3 -translate-x-1/2 w-24 h-6 bg-[#F6B81D] border-2 border-white flex items-center justify-center font-mono text-[9px] font-bold text-[#1D1D1B]"
        >
          BLOC STREAM
        </div>
      </div>

      {/* Mobile Touch Controls */}
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <button
          type="button"
          onClick={() => setPaddleX((p) => Math.max(10, p - 14))}
          className="notebook-btn px-4 py-1.5 font-bold cursor-pointer"
        >
          &larr; LEFT
        </button>
        <span className="text-[#6E6A61]">Move cursor across screen to steer BLoC Stream</span>
        <button
          type="button"
          onClick={() => setPaddleX((p) => Math.min(90, p + 14))}
          className="notebook-btn px-4 py-1.5 font-bold cursor-pointer"
        >
          RIGHT &rarr;
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   GAME 3: STACK PAIR MEMORY (Gemini AI & Full-Stack Tech Matcher)
   ============================================================================ */
const CARD_PAIRS = [
  { key: 'flutter', text: 'FLUTTER', bg: '#1885D8' },
  { key: 'flutter', text: 'DART 3', bg: '#1885D8' },
  { key: 'iot', text: 'MQTT 5.0', bg: '#2E9E5B' },
  { key: 'iot', text: 'ZIGBEE', bg: '#2E9E5B' },
  { key: 'ai', text: 'GEMINI AI', bg: '#F27BA5' },
  { key: 'ai', text: 'NODE.JS', bg: '#F27BA5' },
  { key: 'arch', text: 'BLOC', bg: '#F6B81D' },
  { key: 'arch', text: 'CLEAN ARCH', bg: '#F6B81D' },
  { key: 'pay', text: 'STRIPE', bg: '#EE4B22' },
  { key: 'pay', text: 'RAZORPAY', bg: '#EE4B22' },
  { key: 'cloud', text: 'FIREBASE', bg: '#1D1D1B' },
  { key: 'cloud', text: 'GCP CLOUD', bg: '#1D1D1B' },
];

const shuffleCards = () =>
  [...CARD_PAIRS]
    .sort(() => Math.random() - 0.5)
    .map((c, idx) => ({ ...c, id: idx }));

const StackMemoryGame = () => {
  const [cards, setCards] = useState(() => shuffleCards());
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  const resetGame = () => {
    setCards(shuffleCards());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  const handleFlip = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(cards[idx].key)) {
      return;
    }
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = nextFlipped;
      if (cards[firstIdx].key === cards[secondIdx].key) {
        setMatched((prev) => [...prev, cards[firstIdx].key]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  const allMatched = matched.length === 6;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1D1D1B]/20 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-0.5 bg-[#F27BA5] font-bold">PAIRS: {matched.length}/6</span>
          <span className="text-[#6E6A61] font-bold">MOVES: {moves}</span>
        </div>
        <button
          type="button"
          onClick={resetGame}
          className="notebook-btn px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" /> Shuffle
        </button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
        {cards.map((card, idx) => {
          const isRevealed = flipped.includes(idx) || matched.includes(card.key);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(idx)}
              style={{
                backgroundColor: isRevealed ? card.bg : '#EAE3D5',
                color: isRevealed ? '#FFFFFF' : '#1D1D1B',
              }}
              className="h-20 border border-[#1D1D1B] flex items-center justify-center p-2 font-mono text-[11px] font-bold uppercase text-center transition-all cursor-pointer"
            >
              {isRevealed ? card.text : '?'}
            </button>
          );
        })}
      </div>

      {allMatched && (
        <div className="p-3 bg-[#F6B81D] border border-[#1D1D1B] font-mono text-xs font-bold flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Trophy className="w-4 h-4" /> Stack Matched in {moves} moves!
          </span>
          <button type="button" onClick={resetGame} className="underline cursor-pointer">
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   MAIN TECH ARCADE SECTION
   ============================================================================ */
export const TechGamesSection = () => {
  const [activeGame, setActiveGame] = useState('mqtt');

  return (
    <section id="games" className="bg-[#FFFFFF] border-b border-[#1D1D1B]/20 px-5 sm:px-10 py-14 sm:py-18">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar: Arcade Index */}
        <div className="lg:col-span-4 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F27BA5] text-[#1D1D1B] font-mono text-[10px] font-bold uppercase tracking-wider">
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>TECH STACK ARCADE</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-[#1D1D1B] leading-tight">
            PLAYABLE <span className="font-serif italic font-normal">EXPERIMENTS</span> BASED ON MY STACK.
          </h2>

          <p className="font-mono text-xs text-[#6E6A61] leading-relaxed">
            Try 3 mini-games inspired by the technologies I ship in production—IoT MQTT routing, Flutter BLoC state catching, and Gemini/Cloud pairing.
          </p>

          <div className="space-y-2.5">
            {[
              { id: 'mqtt', title: '01. MQTT Packet Router', sub: 'IoT Protocol Memory', icon: <Cpu className="w-4 h-4" />, color: 'bg-[#1885D8] text-white' },
              { id: 'bloc', title: '02. Flutter State Catcher', sub: 'BLoC Reflex Arcade', icon: <Layers className="w-4 h-4" />, color: 'bg-[#F6B81D] text-[#1D1D1B]' },
              { id: 'memory', title: '03. Stack Pair Memory', sub: 'Gemini & Cloud Match', icon: <Bot className="w-4 h-4" />, color: 'bg-[#EE4B22] text-white' },
            ].map((g) => {
              const isSelected = activeGame === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActiveGame(g.id)}
                  className={`w-full p-4 border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#1D1D1B] bg-[#F3EFE6]'
                      : 'border-[#1D1D1B]/20 bg-white hover:bg-[#EAE3D5]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`p-2 ${g.color}`}>{g.icon}</span>
                    <div>
                      <div className="font-bold text-sm text-[#1D1D1B]">{g.title}</div>
                      <div className="font-mono text-[10px] text-[#6E6A61] uppercase">{g.sub}</div>
                    </div>
                  </div>
                  <Zap className={`w-4 h-4 ${isSelected ? 'text-[#EE4B22]' : 'text-[#8E897E]'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Playable Game Board */}
        <div className="lg:col-span-8 bg-[#F3EFE6] border border-[#1D1D1B]/30 p-6 sm:p-8 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGame}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeGame === 'mqtt' && <MqttPacketGame />}
              {activeGame === 'bloc' && <FlutterCatcherGame />}
              {activeGame === 'memory' && <StackMemoryGame />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default TechGamesSection;
