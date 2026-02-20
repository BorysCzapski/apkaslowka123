import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { Trash2, Plus } from 'lucide-react';

export default function Vocabulary() {
  const [sets, setSets] = useState([]);
  const [activeSet, setActiveSet] = useState(null);
  const [words, setWords] = useState([]);
  
  const [newSetName, setNewSetName] = useState('');
  const [newWord, setNewWord] = useState({ term: '', definition: '', example: '' });

  useEffect(() => { fetchSets(); }, []);
  useEffect(() => { if (activeSet) fetchWords(activeSet); }, [activeSet]);

  async function fetchSets() {
    const { data } = await supabase.from('vocab_sets').select('*').order('created_at', { ascending: false });
    setSets(data || []);
  }

  async function fetchWords(setId) {
    const { data } = await supabase.from('words').select('*').eq('set_id', setId);
    setWords(data || []);
  }

  async function createSet() {
    if (!newSetName.trim()) return;
    const { data, error } = await supabase.from('vocab_sets').insert([{ title: newSetName }]).select();
    if (!error) {
      setSets([data[0], ...sets]);
      setNewSetName('');
    }
  }

  async function addWord() {
    if (!activeSet) {
      alert("Please select a Vocabulary Set from the left list first!");
      return;
    }
    if (!newWord.term || !newWord.definition) {
      alert("Please fill in at least the Term and Definition.");
      return;
    }

    const { data, error } = await supabase
      .from('words')
      .insert([{ ...newWord, set_id: activeSet }])
      .select();

    if (error) {
      console.error("Supabase Error:", error); 
      alert("Error adding word: " + error.message);
    } else {
      setWords([data[0], ...words]);
      setNewWord({ term: '', definition: '', example: '' });
    }
  }

  async function deleteWord(id) {
    await supabase.from('words').delete().eq('id', id);
    setWords(words.filter(w => w.id !== id));
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-4 rounded-lg shadow h-fit">
        <h2 className="text-xl font-bold mb-4 text-indigo-700">Vocabulary Sets</h2>
        <div className="flex gap-2 mb-4">
          <input 
            className="border p-2 rounded flex-1 text-sm" 
            placeholder="New Set Name"
            value={newSetName}
            onChange={e => setNewSetName(e.target.value)}
          />
          <button onClick={createSet} className="bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700"><Plus size={20} /></button>
        </div>
        <ul className="space-y-2">
          {sets.map(set => (
            <li 
              key={set.id} 
              onClick={() => setActiveSet(set.id)}
              className={`p-3 rounded cursor-pointer transition ${activeSet === set.id ? 'bg-indigo-100 border-l-4 border-indigo-600' : 'hover:bg-gray-100'}`}
            >
              {set.title}
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-span-2 bg-white p-6 rounded-lg shadow">
        {!activeSet ? (
          <p className="text-gray-500 text-center py-10">Select a set to manage words</p>
        ) : (
          <>
            <h2 className="text-xl font-bold mb-4">Add New Word</h2>
            <div className="grid gap-3 mb-6 bg-gray-50 p-4 rounded border">
              <input 
                className="border p-2 rounded" placeholder="Term (e.g. Mitochondria)" 
                value={newWord.term} onChange={e => setNewWord({...newWord, term: e.target.value})}
              />
              <input 
                className="border p-2 rounded" placeholder="Definition" 
                value={newWord.definition} onChange={e => setNewWord({...newWord, definition: e.target.value})}
              />
              <input 
                className="border p-2 rounded" placeholder="Example Sentence" 
                value={newWord.example} onChange={e => setNewWord({...newWord, example: e.target.value})}
              />
              <button onClick={addWord} className="bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700">Add Word</button>
            </div>

            <h3 className="font-bold text-lg mb-2">Word List ({words.length})</h3>
            <div className="space-y-3">
              {words.map(word => (
                <div key={word.id} className="border-b pb-3 flex justify-between items-start">
                  <div>
                    <p className="font-bold text-lg">{word.term}</p>
                    <p className="text-gray-700">{word.definition}</p>
                    {word.example && <p className="text-gray-500 italic text-sm">"{word.example}"</p>}
                  </div>
                  <button onClick={() => deleteWord(word.id)} className="text-red-400 hover:text-red-600">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}