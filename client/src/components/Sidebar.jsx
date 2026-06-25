import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import { getUserHistory, deleteHistoryItem } from '../services/api';

export default function Sidebar({ isOpen, onToggle, userId, onSelectHistory }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && userId) {
      loadHistory();
    }
  }, [isOpen, userId]);

  const loadHistory = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const items = await getUserHistory(userId);
      setHistory(items);
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e, historyId) => {
    e.stopPropagation();
    if (!userId) return;

    try {
      await deleteHistoryItem(historyId, userId);
      setHistory(history.filter((item) => item._id !== historyId));
    } catch (error) {
      console.error('Failed to delete history:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);

    if (date.toDateString() === today.toDateString()) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const truncatePrompt = (prompt, length = 40) => {
    return prompt.length > length ? prompt.substring(0, length) + '...' : prompt;
  };

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-[#0d0d0d] border-r border-gray-700 transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h2 className="text-lg font-semibold text-white">History</h2>
            <button
              onClick={onToggle}
              className="p-1 hover:bg-gray-700 rounded-lg transition text-gray-400 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>

          {/* History List */}
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center h-20 text-gray-500">
                <span>Loading...</span>
              </div>
            ) : history.length === 0 ? (
              <div className="flex items-center justify-center h-20 text-gray-500 text-sm">
                <span>No history yet</span>
              </div>
            ) : (
              <div className="space-y-2 p-4">
                {history.map((item) => (
                  <div
                    key={item._id}
                    onClick={() => onSelectHistory(item)}
                    className="p-3 rounded-lg bg-[#1a1a1a] border border-gray-700 hover:border-gray-600 hover:bg-gray-800 cursor-pointer transition group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-300 break-words font-medium whitespace-normal">
                          {item.prompt}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{formatDate(item.createdAt)}</p>
                      </div>
                      <button
                        onClick={(e) => handleDelete(e, item._id)}
                        className="p-1 opacity-0 group-hover:opacity-100 hover:bg-red-950 rounded transition text-gray-500 hover:text-red-400"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 sm:hidden"
          onClick={onToggle}
        />
      )}

      {/* Toggle Button (when closed) */}
      {/* Sidebar is controlled from the top-left header button now. */}
    </>
  );
}
