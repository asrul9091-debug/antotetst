
import React, { useState } from 'react';
import { LEVELS } from './constants';
import LevelView from './components/LevelView';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'level' | 'finish'>('home');
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);

  const startLevel = (idx: number) => {
    setCurrentLevelIdx(idx);
    setView('level');
  };

  const nextLevel = () => {
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx(prev => prev + 1);
    } else {
      setView('finish');
    }
  };

  const reset = () => {
    setCurrentLevelIdx(0);
    setView('home');
  };

  if (view === 'home') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-green-50">
        <div className="text-center mb-12 animate-bounce">
          <h1 className="text-6xl md:text-8xl font-kids text-green-600 drop-shadow-lg mb-2">I CAN READ</h1>
          <p className="text-xl md:text-2xl text-green-700 font-semibold italic">A Reading Module for Young Learners</p>
          <p className="text-lg text-amber-600 font-bold mt-2">By: Teacher Shafiqah</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">
          {LEVELS.map((level, idx) => (
            <button
              key={level.id}
              onClick={() => startLevel(idx)}
              className="bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border-b-8 border-green-500 group flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors">
                <span className="text-3xl font-kids text-green-600 group-hover:text-white">{level.id}</span>
              </div>
              <h3 className="text-2xl font-kids text-gray-800 mb-2">{level.title}</h3>
              <p className="text-gray-500 text-sm leading-tight">{level.subtitle}</p>
            </button>
          ))}
        </div>

        <div className="mt-16 flex gap-4">
            <div className="animate-pulse bg-amber-400 p-4 rounded-full">
                <span className="text-white text-4xl">🌟</span>
            </div>
             <div className="animate-pulse delay-150 bg-green-400 p-4 rounded-full">
                <span className="text-white text-4xl">📚</span>
            </div>
             <div className="animate-pulse delay-300 bg-blue-400 p-4 rounded-full">
                <span className="text-white text-4xl">🎨</span>
            </div>
        </div>
      </div>
    );
  }

  if (view === 'finish') {
    return (
      <div className="min-h-screen bg-amber-400 flex flex-col items-center justify-center p-8 text-white text-center">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl max-w-2xl border-8 border-amber-300 transform transition-all hover:scale-105">
          <h1 className="text-6xl font-kids text-amber-500 mb-6">Congratulations!</h1>
          <p className="text-4xl font-kids text-green-500 mb-8">You did it!</p>
          
          <div className="w-48 h-48 mx-auto mb-8 bg-amber-100 rounded-full flex items-center justify-center text-7xl animate-bounce">
            🏆
          </div>

          <p className="text-xl text-gray-700 leading-relaxed mb-10">
            You've officially completed this reading module, and every page you've read has made you a stronger and more confident reader.
          </p>

          <button 
            onClick={reset}
            className="bg-green-500 hover:bg-green-600 text-white font-kids text-2xl px-12 py-4 rounded-2xl shadow-xl transition-transform active:scale-95"
          >
            Read Again! 📚
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 flex flex-col">
      <header className="p-4 flex justify-between items-center max-w-5xl mx-auto w-full">
         <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-kids">R</div>
            <span className="text-xl font-kids text-green-700">I CAN READ</span>
         </div>
         <div className="flex gap-1">
           {LEVELS.map((l, i) => (
             <div 
               key={l.id} 
               className={`w-3 h-3 rounded-full ${i <= currentLevelIdx ? 'bg-green-500' : 'bg-green-200'}`}
             />
           ))}
         </div>
      </header>
      <main className="flex-1 flex items-center">
        <LevelView 
          level={LEVELS[currentLevelIdx]} 
          onNext={nextLevel}
          onBack={reset}
        />
      </main>
    </div>
  );
};

export default App;
