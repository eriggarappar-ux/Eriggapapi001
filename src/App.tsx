/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Wallet, 
  ShieldCheck, 
  Cpu, 
  Coins, 
  Globe, 
  Zap, 
  ChevronRight, 
  RotateCcw,
  CheckCircle2,
  XCircle,
  User,
  Send
} from 'lucide-react';

type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

interface Question {
  id: number;
  topic: string;
  difficulty: Difficulty;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    topic: 'Bitcoin Basics',
    difficulty: 'Beginner',
    question: "Who is credited with creating Bitcoin in 2008?",
    options: {
      A: "Vitalik Buterin",
      B: "Satoshi Nakamoto",
      C: "Elon Musk",
      D: "Charlie Lee"
    },
    correctAnswer: 'B',
    explanation: "Satoshi Nakamoto is the pseudonymous name used by the person or group who developed Bitcoin and authored its whitepaper."
  },
  {
    id: 2,
    topic: 'Blockchain Fundamentals',
    difficulty: 'Beginner',
    question: "What is a blockchain at its core?",
    options: {
      A: "A type of social media",
      B: "A centralized cloud server",
      C: "A distributed digital ledger",
      D: "A physical chain of computers"
    },
    correctAnswer: 'C',
    explanation: "A blockchain is a decentralized, distributed ledger that records transactions across many computers so that the record cannot be altered retroactively."
  },
  {
    id: 3,
    topic: 'NFTs',
    difficulty: 'Beginner',
    question: "What does 'NFT' stand for?",
    options: {
      A: "New Financial Tool",
      B: "Non-Fungible Token",
      C: "Network File Transfer",
      D: "National Fund Trust"
    },
    correctAnswer: 'B',
    explanation: "Non-Fungible means it's unique and can't be replaced with something else. A Bitcoin is fungible (trade one for another), but an NFT is unique."
  },
  {
    id: 4,
    topic: 'DeFi',
    difficulty: 'Intermediate',
    question: "What does 'DeFi' stand for in the crypto world?",
    options: {
      A: "Definitive Finance",
      B: "Delayed Filing",
      C: "Decentralized Finance",
      D: "Digital Federation"
    },
    correctAnswer: 'C',
    explanation: "DeFi is an umbrella term for financial services on public blockchains, primarily Ethereum, that eliminate the need for traditional intermediaries."
  },
  {
    id: 5,
    topic: 'Security',
    difficulty: 'Intermediate',
    question: "What should you NEVER share with anyone to keep your wallet safe?",
    options: {
      A: "Your public wallet address",
      B: "Your seed phrase / private key",
      C: "Your favorite crypto influencer",
      D: "Your transaction history"
    },
    correctAnswer: 'B',
    explanation: "Your seed phrase is the master key to your funds. Anyone with it can steal your assets. Never share it or store it online!"
  },
  {
    id: 6,
    topic: 'Wallets',
    difficulty: 'Intermediate',
    question: "What is a 'Cold Wallet'?",
    options: {
      A: "A wallet kept in a refrigerator",
      B: "A wallet that only holds stablecoins",
      C: "A hardware device not connected to the internet",
      D: "A wallet that has been hacked"
    },
    correctAnswer: 'C',
    explanation: "Cold storage (or cold wallets) are offline devices used to store crypto, making them much harder to hack than 'hot' online wallets."
  },
  {
    id: 7,
    topic: 'Web3 Concepts',
    difficulty: 'Advanced',
    question: "In Ethereum, what is 'Gas' used for?",
    options: {
      A: "To power physical mining rigs",
      B: "To pay for transaction processing fees",
      C: "To cool down server farms",
      D: "To vote on governance proposals"
    },
    correctAnswer: 'B',
    explanation: "Gas refers to the unit that measures the amount of computational effort required to execute specific operations on the Ethereum network."
  },
  {
    id: 8,
    topic: 'DAOs',
    difficulty: 'Advanced',
    question: "What is a 'DAO'?",
    options: {
      A: "Digital Asset Organization",
      B: "Decentralized Autonomous Organization",
      C: "Distributed Access Online",
      D: "Data Analysis Office"
    },
    correctAnswer: 'B',
    explanation: "A DAO is an organization represented by rules encoded as a computer program that is transparent, controlled by the organization members and not influenced by a central government."
  },
  {
    id: 9,
    topic: 'Staking',
    difficulty: 'Advanced',
    question: "What is 'Staking' in a Proof of Stake (PoS) network?",
    options: {
      A: "Selling all your tokens at once",
      B: "Locking up tokens to support network security and earn rewards",
      C: "Predicting the price of a token",
      D: "Mining tokens using high-end GPUs"
    },
    correctAnswer: 'B',
    explanation: "Staking involves committing your crypto assets to support a blockchain network and confirm transactions in exchange for rewards."
  },
  {
    id: 10,
    topic: 'Smart Contracts',
    difficulty: 'Advanced',
    question: "What is a 'Smart Contract'?",
    options: {
      A: "A legal document signed by a lawyer",
      B: "A contract that automatically updates its terms",
      C: "Self-executing code with terms directly written into lines of code",
      D: "An AI that manages your crypto portfolio"
    },
    correctAnswer: 'C',
    explanation: "Smart contracts are programs stored on a blockchain that run when predetermined conditions are met, automating agreements without intermediaries."
  }
];

type GameState = 'welcome' | 'quiz' | 'feedback' | 'result';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [playerName, setPlayerName] = useState('');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; explanation: string } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState === 'quiz') {
        const key = e.key.toUpperCase();
        if (['A', 'B', 'C', 'D'].includes(key)) {
          handleAnswer(key as 'A' | 'B' | 'C' | 'D');
        }
      } else if (gameState === 'feedback') {
        if (e.key === 'Enter') {
          nextQuestion();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, currentIdx]);

  const currentQuestion = QUESTIONS[currentIdx];

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.trim()) {
      setGameState('quiz');
    }
  };

  const handleAnswer = (choice: 'A' | 'B' | 'C' | 'D') => {
    if (gameState !== 'quiz') return;
    
    const isCorrect = choice === currentQuestion.correctAnswer;
    if (isCorrect) setScore(s => s + 1);
    
    setSelectedAnswer(choice);
    setFeedback({
      isCorrect,
      explanation: currentQuestion.explanation
    });
    setGameState('feedback');
  };

  const nextQuestion = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedAnswer(null);
      setFeedback(null);
      setGameState('quiz');
    } else {
      setGameState('result');
    }
  };

  const resetGame = () => {
    setGameState('welcome');
    setPlayerName('');
    setCurrentIdx(0);
    setScore(0);
    setSelectedAnswer(null);
    setFeedback(null);
  };

  const getRating = () => {
    if (score <= 4) return { label: 'Beginner 🧊', color: 'text-blue-400', tip: 'Keep learning! The blockchain world is vast. Try reading the Bitcoin Whitepaper!' };
    if (score <= 7) return { label: 'Intermediate ⛓️', color: 'text-yellow-400', tip: 'Great job! You know your way around. Try exploring DeFi protocols next!' };
    return { label: 'Web3 Pro 🚀', color: 'text-emerald-400', tip: 'Absolute legend! You are ready to build the future of the decentralized web.' };
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-2xl mx-auto px-6 py-12 min-h-screen flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {gameState === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              <div className="inline-flex p-4 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 mb-4">
                <Globe className="w-12 h-12 text-emerald-400 animate-pulse" />
              </div>
              <div className="space-y-3">
                <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
                  Web3 Master Quiz
                </h1>
                <p className="text-zinc-400 text-lg">
                  Test your crypto knowledge in 10 questions.
                </p>
                <a 
                  href="https://t.me/Eriggapapi" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400/60 hover:text-emerald-400 text-sm font-medium transition-colors pointer-events-auto"
                >
                  <Send className="w-3 h-3" />
                  Created by @Eriggapapi
                </a>
              </div>

              <form onSubmit={handleStart} className="max-w-sm mx-auto space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 group"
                >
                  Start Game
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          )}

          {(gameState === 'quiz' || gameState === 'feedback') && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="space-y-8"
            >
              {/* Progress Header */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500">
                    <Zap className="w-3 h-3" />
                    Question {currentIdx + 1} of {QUESTIONS.length}
                  </div>
                  <div className="h-1.5 w-48 bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-emerald-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-zinc-900/80 border border-zinc-800 px-4 py-2 rounded-2xl">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span className="font-mono font-bold text-emerald-400">{score}</span>
                </div>
              </div>

              {/* Question Card */}
              <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-[32px] p-8 space-y-8 backdrop-blur-sm">
                <div className="space-y-4">
                  <div className="inline-flex px-3 py-1 rounded-full bg-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-400 border border-zinc-700">
                    {currentQuestion.topic} • {currentQuestion.difficulty}
                  </div>
                  <h2 className="text-2xl font-medium leading-tight">
                    {currentQuestion.question}
                  </h2>
                </div>

                <div className="grid gap-3">
                  {(['A', 'B', 'C', 'D'] as const).map((key) => {
                    const isSelected = selectedAnswer === key;
                    const isCorrect = key === currentQuestion.correctAnswer;
                    const showFeedback = gameState === 'feedback';
                    
                    let buttonClass = "w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between group ";
                    
                    if (!showFeedback) {
                      buttonClass += "bg-zinc-900/50 border-zinc-800 hover:border-emerald-500/50 hover:bg-emerald-500/5";
                    } else {
                      if (isCorrect) {
                        buttonClass += "bg-emerald-500/10 border-emerald-500 text-emerald-400";
                      } else if (isSelected && !isCorrect) {
                        buttonClass += "bg-red-500/10 border-red-500 text-red-400";
                      } else {
                        buttonClass += "bg-zinc-900/20 border-zinc-800/50 opacity-50";
                      }
                    }

                    return (
                      <button
                        key={key}
                        onClick={() => handleAnswer(key)}
                        disabled={showFeedback}
                        className={buttonClass}
                      >
                        <div className="flex items-center gap-4">
                          <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-sm border ${
                            isSelected ? 'bg-current text-zinc-950 border-transparent' : 'border-zinc-700 text-zinc-500'
                          }`}>
                            {key}
                          </span>
                          <span className="font-medium">{currentQuestion.options[key]}</span>
                        </div>
                        {showFeedback && isCorrect && <CheckCircle2 className="w-5 h-5" />}
                        {showFeedback && isSelected && !isCorrect && <XCircle className="w-5 h-5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback Section */}
              <AnimatePresence>
                {gameState === 'feedback' && feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className={`p-6 rounded-3xl border ${
                      feedback.isCorrect ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-red-500/5 border-red-500/20'
                    }`}>
                      <div className="flex gap-4">
                        <div className={`shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center ${
                          feedback.isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {feedback.isCorrect ? <CheckCircle2 /> : <XCircle />}
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-bold text-lg">
                            {feedback.isCorrect ? 'Correct!' : 'Not quite...'}
                          </h4>
                          <p className="text-zinc-400 leading-relaxed">
                            {feedback.explanation}
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={nextQuestion}
                      className="w-full bg-zinc-100 hover:bg-white text-zinc-950 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
                    >
                      {currentIdx < QUESTIONS.length - 1 ? 'Next Question' : 'See Results'}
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {gameState === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-10"
            >
              <div className="space-y-4">
                <div className="inline-flex p-6 rounded-full bg-zinc-900 border border-zinc-800 shadow-2xl shadow-emerald-500/10">
                  <Trophy className="w-16 h-16 text-yellow-500" />
                </div>
                <h1 className="text-4xl font-bold">Quiz Complete!</h1>
                <p className="text-zinc-400">Great effort, {playerName}!</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-[32px] space-y-1">
                  <div className="text-zinc-500 text-xs font-mono uppercase tracking-widest">Final Score</div>
                  <div className="text-4xl font-bold text-emerald-400">{score} / 10</div>
                </div>
                <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-[32px] space-y-1">
                  <div className="text-zinc-500 text-xs font-mono uppercase tracking-widest">Accuracy</div>
                  <div className="text-4xl font-bold text-blue-400">{Math.round((score / 10) * 100)}%</div>
                </div>
              </div>

              <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest">Your Rating</h3>
                  <span className={`font-bold ${getRating().color}`}>{getRating().label}</span>
                </div>
                <p className="text-zinc-300 italic leading-relaxed">
                  "{getRating().tip}"
                </p>
              </div>

              <button
                onClick={resetGame}
                className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-100 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-6 left-0 right-0 text-center pointer-events-none">
        <a 
          href="https://t.me/Eriggapapi" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-md text-[10px] font-mono text-zinc-500 hover:text-emerald-400 hover:border-emerald-500/50 uppercase tracking-widest transition-all pointer-events-auto"
        >
          <Send className="w-3 h-3" />
          Built by @Eriggapapi
        </a>
      </footer>
    </div>
  );
}
