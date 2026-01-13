
import React, { useState, useEffect } from 'react';
import { LevelContent } from '../types';
import AudioPlayer from './AudioPlayer';
import { generateImage } from '../services/geminiService';

interface LevelViewProps {
  level: LevelContent;
  onNext: () => void;
  onBack: () => void;
}

const LevelView: React.FC<LevelViewProps> = ({ level, onNext, onBack }) => {
  const [images, setImages] = useState<Record<string, string>>({});
  const [loadingImages, setLoadingImages] = useState(false);

  useEffect(() => {
    const fetchImages = async () => {
      setLoadingImages(true);
      const newImages: Record<string, string> = {};
      
      // Fetch an image for the primary vocabulary word
      const mainWord = level.vocabulary[0];
      if (mainWord) {
        const url = await generateImage(mainWord.toLowerCase());
        if (url) newImages[mainWord] = url;
      }
      
      setImages(newImages);
      setLoadingImages(false);
    };

    fetchImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level.id]);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-green-200">
        <div className="bg-green-500 p-6 text-white flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-kids">{level.title}</h2>
            <p className="text-lg opacity-90">{level.subtitle}</p>
          </div>
          <button 
            onClick={onBack}
            className="bg-white text-green-600 px-4 py-2 rounded-full font-bold hover:bg-green-50 transition-colors shadow-md"
          >
            Menu
          </button>
        </div>

        <div className="p-8 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-6 w-full">
            {level.sentences.map((sentence, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-4 bg-green-50 p-4 rounded-2xl border-2 border-green-100 hover:border-green-300 transition-all group"
              >
                <p className="text-2xl md:text-3xl font-medium text-gray-800 flex-1 leading-relaxed">
                  {sentence}
                </p>
                <AudioPlayer text={sentence} />
              </div>
            ))}

            <div className="mt-8">
              <h3 className="text-xl font-bold text-green-600 mb-4 uppercase tracking-widest">Vocabulary</h3>
              <div className="flex flex-wrap gap-3">
                {level.vocabulary.map((word) => (
                  <span 
                    key={word} 
                    className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full font-bold text-lg shadow-sm border-2 border-amber-200"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/3 flex flex-col items-center">
             <div className="w-full aspect-square bg-gray-100 rounded-3xl overflow-hidden shadow-inner border-4 border-white flex items-center justify-center relative">
                {loadingImages ? (
                   <div className="animate-pulse flex flex-col items-center">
                      <div className="w-16 h-16 bg-green-200 rounded-full mb-2"></div>
                      <span className="text-green-400 font-bold">Painting...</span>
                   </div>
                ) : images[level.vocabulary[0]] ? (
                  <img 
                    src={images[level.vocabulary[0]]} 
                    alt={level.vocabulary[0]} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img 
                    src={`https://picsum.photos/seed/${level.id}/400/400`} 
                    alt="placeholder"
                    className="w-full h-full object-cover"
                  />
                )}
             </div>
             <p className="mt-4 text-amber-600 font-kids text-xl">{level.vocabulary[0]}</p>
          </div>
        </div>

        <div className="bg-gray-50 p-6 flex justify-center border-t border-gray-100">
          <button 
            onClick={onNext}
            className="bg-amber-400 hover:bg-amber-500 text-amber-900 font-kids text-2xl px-12 py-4 rounded-2xl shadow-xl transform transition-all hover:scale-105 active:scale-95"
          >
            {level.id === 5 ? "Finish!" : "Next Level ➜"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LevelView;
