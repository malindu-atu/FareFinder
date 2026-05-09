import { useState, useEffect } from 'react';

const STORAGE_KEY = 'farefinder_recent_searches';
const MAX_SEARCHES = 3;

/**
 * Custom hook for managing recent searches in localStorage.
 * Returns searches array and a save function.
 */
export function useRecentSearches() {
  const [searches, setSearches] = useState([]);

  // Load on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSearches(JSON.parse(raw));
    } catch (e) {
      setSearches([]);
    }
  }, []);

  function saveSearch(pickup, dropoff) {
    setSearches(prev => {
      // Remove duplicate
      const filtered = prev.filter(
        s => !(s.pickup.name === pickup.name && s.dropoff.name === dropoff.name)
      );
      // Add to front, cap at MAX
      const updated = [{ pickup, dropoff }, ...filtered].slice(0, MAX_SEARCHES);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not save search:', e);
      }

      return updated;
    });
  }

  return { searches, saveSearch };
}
