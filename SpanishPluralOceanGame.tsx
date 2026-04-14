import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Waves, 
  Fish, 
  Anchor, 
  RotateCcw, 
  Star, 
  Trophy, 
  ArrowRight,
  Droplets,
  Wind,
  Compass
} from 'lucide-react';

// --- Types ---
interface WordChallenge {
  singular: string;
  options: string[];
  correct: string;
  translation: string;
}

// --- Data ---
const CHALLENGES: WordChallenge[] = [
  { singular: "El pez", options: ["Los pezes", "Los peces", "Los pezs"], correct: "Los peces", translation: "Ձուկ" },
  { singular: "El tiburón", options: ["Los tiburónes", "Los tiburones", "Los tiburóns"], correct: "Los tiburones", translation: "Շնաձուկ" },
  { singular: "El coral", options: ["Los corals", "Los corales", "Los coralses"], correct: "Los corales", translation: "Մարջան" },
  { singular: "El delfín", options: ["Los delfines", "Los delfínes", "Los delfíns"], correct: "Los delfines", translation: "Դելֆին" },
  { singular: "La ola", options: ["Las olas", "Las olaes", "Las olass"], correct: "Las olas", translation: "Ալիք" },
  { singular: "El cangrejo", options: ["Los cangrejos", "Los cangrejoes", "Los cangrejs"], correct: "Los cangrejos", translation: "Խեցգետին" },
  { singular: "La medusa", options: ["Las medusas", "Las medusaes", "Las medusass"], correct: "Las medusas", translation: "Մեդուզա" },
  { singular: "El pulpo", options: ["Los pulpos", "Los pulpoes", "Los pulpoces"], correct: "Los pulpos", translation: "Ութոտնուկ" },
  { singular: "La ballena", options: ["Las ballenas", "Las ballenaes", "Las ballenaces"], correct: "Las ballenas", translation: "Կետ" },
  { singular: "La perla", options: ["Las perlas", "Las perlaes", "Las perlacez"], correct: "Las perlas", translation: "Մարգարիտ" },
  { singular: "La luz", options: ["Las luzes", "Las luces", "Las luzs"], correct: "Las luces", translation: "Լույս" },
  { singular: "El mar", options: ["Los mars", "Los mares", "Los marces"], correct: "Los mares", translation: "Ծով" },
  { singular: "La isla", options: ["Las islas", "Las islaes", "Las islaces"], correct: "Las islas", translation: "Կղզի" },
  { singular: "El barco", options: ["Los barcos", "Los barcoes", "Los barcoces"], correct: "Los barcos", translation: "Նավ" },
  { singular: "La red", options: ["Las reds", "Las redes", "Las redces"], correct: "Las redes", translation: "Ցանց" },
  { singular: "La sal", options: ["Las sals", "Las sales", "Las salces"], correct: "Las sales", translation: "Աղ" },
  { singular: "El capitán", options: ["Los capitánes", "Los capitanes", "Los capitáns"], correct: "Los capitanes", translation: "Կապիտան" },
  { singular: "El tesoro", options: ["Los tesoros", "Los tesoroes", "Los tesoroces"], correct: "Los tesoros", translation: "Գանձ" },
  { singular: "La caracola", options: ["Las caracolas", "Las caracolaes", "Las caracolaces"], correct: "Las caracolas", translation: "Խխունջ" },
  { singular: "La playa", options: ["Las playas", "Las playaes", "Las playaces"], correct: "Las playas", translation: "Լողափ" },
];

export default function SpanishPluralOceanGame() {
  const [view, setView] = useState<'intro' | 'game' | 'result'>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const current = CHALLENGES[currentIndex];

  const handleChoice = (choice: string) => {
    if (feedback) return;
    const isCorrect = choice === current.correct;
    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < CHALLENGES.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setView('result');
      }
    }, 1500);
  };

  const reset = () => {
    setView('intro');
    setCurrentIndex(0);
    setScore(0);
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-400 via-blue-600 to-indigo-900 text-white font-sans overflow-hidden flex flex-col items-center justify-center p-4 relative">
      
      {/* Animated Bubbles Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '110vh', x: Math.random() * 100 + '%' }}
            animate={{ y: '-10vh' }}
            transition={{ 
              duration: Math.random() * 10 + 5, 
              repeat: Infinity, 
              delay: Math.random() * 5,
              ease: "linear"
            }}
            className="absolute w-4 h-4 bg-white/20 rounded-full backdrop-blur-sm"
            style={{ width: Math.random() * 40 + 10 + 'px', height: Math.random() * 40 + 10 + 'px' }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {view === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-2xl w-full text-center space-y-12 relative z-10"
          >
            <div className="relative">
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-32 h-32 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center mx-auto border-4 border-white/20 shadow-2xl"
              >
                <Waves className="w-16 h-16 text-white" />
              </motion.div>
              <motion.div 
                animate={{ x: [-20, 20, -20] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <Fish className="w-12 h-12 text-cyan-200 opacity-50" />
              </motion.div>
            </div>

            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none italic drop-shadow-2xl">
                PLURAL <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-white">OCEAN</span>
              </h1>
              <p className="text-cyan-100 font-bold text-lg italic max-w-md mx-auto">
                Սուզվիր օվկիանոսի խորքերը և սովորիր իսպաներենի հոգնակի թվի կազմությունը:
              </p>
            </div>

            <button 
              onClick={() => setView('game')}
              className="group relative px-12 py-6 bg-white text-blue-900 rounded-full font-black text-2xl uppercase tracking-widest hover:scale-105 transition-all active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.2)] flex items-center justify-center gap-4 mx-auto"
            >
              Սկսել Արկածը
              <Anchor className="w-8 h-8 group-hover:rotate-45 transition-transform" />
            </button>
          </motion.div>
        )}

        {view === 'game' && (
          <motion.div 
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-4xl flex flex-col items-center relative z-10"
          >
            {/* HUD */}
            <div className="w-full flex justify-between items-center px-8 py-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 mb-12">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
                  <span className="text-2xl font-black">{score}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="w-6 h-6 text-cyan-300" />
                  <span className="text-xl font-bold uppercase tracking-widest text-cyan-100">Level {currentIndex + 1}</span>
                </div>
              </div>
              <div className="w-48 h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIndex + 1) / CHALLENGES.length) * 100}%` }}
                  className="h-full bg-cyan-300"
                />
              </div>
            </div>

            {/* Main Challenge Bubble */}
            <div className="relative mb-20">
              <motion.div
                key={current.singular}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-64 h-64 md:w-80 md:h-80 bg-white/10 backdrop-blur-2xl rounded-full border-8 border-white/20 flex flex-col items-center justify-center text-center shadow-[0_0_80px_rgba(255,255,255,0.1)]"
              >
                <span className="text-cyan-200 font-black uppercase tracking-widest text-xs mb-2">Singular</span>
                <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter mb-2">{current.singular}</h2>
                <p className="text-white/60 font-bold italic">{current.translation}</p>
              </motion.div>
              
              {/* Decorative Fish */}
              <motion.div 
                animate={{ x: [-100, 100], y: [0, -20, 0] }}
                transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
                className="absolute -top-10 -left-20 opacity-30"
              >
                <Fish className="w-16 h-16" />
              </motion.div>
            </div>

            {/* Options Bubbles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
              {current.options.map((option, i) => (
                <motion.button
                  key={i}
                  disabled={!!feedback}
                  onClick={() => handleChoice(option)}
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative group py-8 px-6 rounded-[3rem] font-black text-2xl transition-all border-4 flex items-center justify-center overflow-hidden ${
                    feedback === 'correct' && option === current.correct
                      ? 'bg-emerald-500 border-emerald-300 text-white shadow-[0_0_40px_rgba(16,185,129,0.5)]'
                      : feedback === 'wrong' && option === current.correct
                      ? 'bg-emerald-500 border-emerald-300 text-white'
                      : feedback === 'wrong' && option !== current.correct
                      ? 'bg-rose-500 border-rose-300 text-white opacity-50'
                      : 'bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {option}
                </motion.button>
              ))}
            </div>

            {/* Feedback Message */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  className="mt-12 text-center"
                >
                  <div className={`text-4xl font-black uppercase tracking-tighter ${feedback === 'correct' ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {feedback === 'correct' ? 'Հիանալի է!' : 'Փորձիր նորից!'}
                  </div>
                  <p className="text-white/60 font-medium italic mt-2">
                    {feedback === 'correct' ? 'Ճիշտ հոգնակին է:' : 'Ճիշտ տարբերակն էր:'} <span className="text-white font-bold">{current.correct}</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {view === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full bg-white/10 backdrop-blur-3xl rounded-[4rem] p-12 text-center shadow-2xl border border-white/20"
          >
            <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(234,179,8,0.4)]">
              <Trophy className="w-12 h-12 text-blue-900" />
            </div>
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-2">ԱՎԱՐՏ!</h2>
            <p className="text-cyan-100 font-bold mb-10 italic">Դուք հաջողությամբ անցաք օվկիանոսի միջով:</p>
            
            <div className="bg-white/5 rounded-[2.5rem] p-10 mb-10 border border-white/10">
              <span className="text-white/40 font-black uppercase text-xs tracking-widest block mb-2">Հավաքած Միավորներ</span>
              <div className="text-8xl font-black text-white tracking-tighter">
                {score}<span className="text-3xl text-white/20">/{CHALLENGES.length}</span>
              </div>
            </div>

            <button 
              onClick={reset}
              className="w-full py-6 bg-white text-blue-900 rounded-full font-black text-xl uppercase tracking-widest hover:bg-cyan-50 transition-all flex items-center justify-center gap-4 shadow-xl"
            >
              <RotateCcw className="w-6 h-6" />
              Նորից Խաղալ
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <div className="fixed bottom-6 left-8 flex items-center gap-4 opacity-30">
        <Compass className="w-5 h-5" />
        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Spanish Plurals • Ocean Quest</span>
      </div>
      
      <div className="fixed bottom-6 right-8 flex items-center gap-4 opacity-30">
        <Wind className="w-5 h-5" />
        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Deep Sea Learning</span>
      </div>
    </div>
  );
}
