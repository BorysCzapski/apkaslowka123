import { useEffect, useState } from 'react';
import { supabase } from '../services/supabase';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function Statistics() {
  const [stats, setStats] = useState([]);
  const [totalWords, setTotalWords] = useState(0);
  const [learnedWords, setLearnedWords] = useState(0);

  useEffect(() => {
    async function getStats() {
      const { data: words } = await supabase.from('words').select('*, vocab_sets(title)');
      
      if (!words) return;

      setTotalWords(words.length);
      setLearnedWords(words.filter(w => w.is_learned).length);

      const setMap = {};
      words.forEach(w => {
        const setName = w.vocab_sets?.title || 'Unknown';
        if (!setMap[setName]) setMap[setName] = { name: setName, total: 0, learned: 0 };
        setMap[setName].total += 1;
        if (w.is_learned) setMap[setName].learned += 1;
      });

      setStats(Object.values(setMap));
    }
    getStats();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Your Progress</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-indigo-500">
          <p className="text-gray-500">Total Words</p>
          <p className="text-3xl font-bold">{totalWords}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
          <p className="text-gray-500">Learned</p>
          <p className="text-3xl font-bold">{learnedWords}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
          <p className="text-gray-500">Completion</p>
          <p className="text-3xl font-bold">
            {totalWords > 0 ? Math.round((learnedWords / totalWords) * 100) : 0}%
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow h-96">
        <h3 className="text-lg font-bold mb-4">Performance by Set</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={stats}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#8884d8" name="Total Words" />
            <Bar dataKey="learned" fill="#82ca9d" name="Learned" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}