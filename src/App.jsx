import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Vocabulary from './pages/Vocabulary';
import Practice from './pages/Practice';
import Statistics from './pages/Statistics';
import VocabularySet from './pages/VocabularySet';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vocab" element={<Vocabulary />} />
          <Route path="/vocab/:id" element={<VocabularySet />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/stats" element={<Statistics />} />
        </Routes>
      </main>
    </div>
  );
}