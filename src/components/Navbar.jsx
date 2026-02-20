import { Link } from 'react-router-dom';
import { Book, BarChart2, PlayCircle, Home } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <span className="font-bold text-xl flex items-center gap-2">
            <Book size={24} /> VocabMaster
          </span>
          <div className="flex space-x-6">
            <Link to="/" className="hover:text-indigo-200 flex gap-1 items-center"><Home size={18}/> Home</Link>
            <Link to="/vocab" className="hover:text-indigo-200 flex gap-1 items-center"><Book size={18}/> My Sets</Link>
            <Link to="/practice" className="hover:text-indigo-200 flex gap-1 items-center"><PlayCircle size={18}/> Practice</Link>
            <Link to="/stats" className="hover:text-indigo-200 flex gap-1 items-center"><BarChart2 size={18}/> Stats</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}