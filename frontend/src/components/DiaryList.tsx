import React, { useEffect, useState } from 'react';
import { getDiaries, DiaryEntry } from '../services/api';

const DiaryList: React.FC = () => {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDiaryEntries = async () => {
      try {
        const data = await getDiaries();
        setEntries(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load diaries');
      } finally {
        setLoading(false);
      }
    };

    loadDiaryEntries();
  }, []);

  if (loading) return <div>Loading diaries...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Your Diary Entries</h2>
      {entries.length === 0 ? (
        <p>No entries found.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {entries.map((entry) => (
            <li key={entry.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <small style={{ color: '#666' }}>{new Date(entry.created_at).toLocaleString()}</small>
                {entry.emotion_score !== undefined && (
                  <span style={{ 
                    backgroundColor: entry.emotion_score > 0 ? '#d4edda' : entry.emotion_score < 0 ? '#f8d7da' : '#e2e3e5',
                    color: entry.emotion_score > 0 ? '#155724' : entry.emotion_score < 0 ? '#721c24' : '#383d41',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '0.8em'
                  }}>
                    Score: {entry.emotion_score}
                  </span>
                )}
              </div>
              <p style={{ margin: 0 }}>{entry.content}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DiaryList;
