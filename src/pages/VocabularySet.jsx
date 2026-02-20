import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from "../services/supabase";
export default function VocabularySet() {
  const { id } = useParams(); 
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWords() {
      setLoading(true);
      
      try {
        const { data, error } = await supabase
          .from('words')       
          .select('*')
          .eq('set_id', id);   
        
        if (data) setWords(data);

      } catch (error) {
        console.error("Błąd pobierania:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchWords();
  }, [id]); 

  if (loading) return <div className="p-10 text-center">Ładowanie słówek...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/vocab" className="text-indigo-600 mb-4 inline-block hover:underline">
        &larr; Wróć do zestawów
      </Link>
      
      <h1 className="text-3xl font-bold mb-6">Słówka (Zestaw #{id})</h1>

      {words.length === 0 ? (
        <p className="text-gray-500">Brak słówek w tym zestawie lub błąd połączenia.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {words.map((item) => (
            <div key={item.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800">{item.word}</h3>
              <p className="text-gray-600 text-lg">{item.translation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}