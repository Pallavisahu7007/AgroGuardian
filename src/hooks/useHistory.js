import { useState, useEffect } from 'react';

export const useHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('agro_history') || '[]');
    setHistory(saved);
  }, []);

  const addToHistory = (record) => {
    const newRecord = { ...record, id: Date.now(), date: new Date().toLocaleDateString() };
    const updated = [newRecord, ...history];
    setHistory(updated);
    localStorage.setItem('agro_history', JSON.stringify(updated));
  };

  return { history, addToHistory };
};