//NIE ZAIMPLEMENTOWALEM W PRACTICE JSX
export default function Flashcard({ word, isFlipped, onFlip }) {
  return (
    <div 
      onClick={onFlip}
      className="w-full h-80 bg-white rounded-2xl shadow-xl flex items-center justify-center cursor-pointer perspective-1000 transition-transform transform hover:scale-[1.02]"
    >
      <div className="text-center p-8">
        <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">
          {isFlipped ? "Definition" : "Term"}
        </p>
        <h1 className="text-4xl font-bold text-indigo-900 select-none">
          {isFlipped ? word.definition : word.term}
        </h1>
        {isFlipped && word.example && (
          <p className="mt-6 text-gray-500 italic">"{word.example}"</p>
        )}
      </div>
    </div>
  );
}