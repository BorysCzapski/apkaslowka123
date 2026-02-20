import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold text-indigo-900 mb-6">Master New Words. Fast.</h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
        Create custom vocabulary sets, practice with flashcards, and track your progress with analytics.
      </p>
      <Link 
        to="/vocab" 
        className="px-8 py-4 bg-indigo-600 text-white text-lg font-bold rounded-full shadow-lg hover:bg-indigo-700 transition"
      >
        Get Started
      </Link>
    </div>
  );
}