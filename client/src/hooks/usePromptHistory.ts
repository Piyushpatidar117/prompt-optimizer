import { useEffect, useState } from 'react';
import type { PromptHistoryItem } from '../types';

const STORAGE_KEY = 'prompt_genie_history';

export function usePromptHistory() {
  const [history, setHistory] = useState<PromptHistoryItem[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const addHistory = (item: PromptHistoryItem) => {
    setHistory((current) => [item, ...current].slice(0, 12));
  };

  const removeHistory = (id: string) => {
    setHistory((current) => current.filter((item) => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return { history, addHistory, removeHistory, clearHistory };
}
