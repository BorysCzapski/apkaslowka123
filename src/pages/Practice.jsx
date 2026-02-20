import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';

export default function Practice() {
  const [sets, setSets] = useState([]);
  const [activeWords, setActiveWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSets() {
      const { data } = await supabase.from('vocab_sets').select('*');
      setSets(data || []);
      setLoading(false);
    }
    loadSets();
  }, []);

  async function startPractice(setId) {
    const { data } = await supabase.from('words').select('*').eq('set_id', setId);
    const shuffled = (data || []).sort(() => 0.5 - Math.random());
    setActiveWords(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  }

  function handleNext(known) {
    if (known) {
      supabase.from('words').update({ is_learned: true }).eq('id', activeWords[currentIndex].id).then();
    }
    setIsFlipped(false);
    if (currentIndex < activeWords.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      alert("Session Complete!");
      setActiveWords([]);
    }
  }

  if (activeWords.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Choose a Set to Practice</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {loading ? <p>Loading...</p> : sets.map(set => (
            <button 
              key={set.id}
              onClick={() => startPractice(set.id)}
              className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition border-2 border-transparent hover:border-indigo-500 text-lg font-semibold"
            >
              {set.title}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const currentWord = activeWords[currentIndex];

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto">
      <div className="w-full flex justify-between mb-4 text-gray-500">
        <span>Word {currentIndex + 1} of {activeWords.length}</span>
        <button onClick={() => setActiveWords([])} className="text-indigo-600 hover:underline">Exit</button>
      </div>


      <div 
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full h-80 bg-white rounded-2xl shadow-xl flex items-center justify-center cursor-pointer perspective-1000 transition-transform transform hover:scale-[1.02]"
      >
        <div className="text-center p-8">
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">
            {isFlipped ? "Definition" : "Term"}
          </p>
          <h1 className="text-4xl font-bold text-indigo-900">
            {isFlipped ? currentWord.definition : currentWord.term}
          </h1>
          {isFlipped && currentWord.example && (
            <p className="mt-6 text-gray-500 italic">"{currentWord.example}"</p>
          )}
        </div>
      </div>
      <p className="mt-4 text-gray-400 text-sm">Click card to flip</p>

      <div className="flex gap-4 mt-8 w-full">
        <button onClick={() => handleNext(false)} className="flex-1 py-4 bg-red-100 text-red-700 font-bold rounded-xl hover:bg-red-200">
          Still Learning
        </button>
        <button onClick={() => handleNext(true)} className="flex-1 py-4 bg-green-100 text-green-700 font-bold rounded-xl hover:bg-green-200">
          Got It!
        </button>
      </div>
    </div>
  );
}