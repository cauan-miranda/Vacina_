import { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_CHILDREN, INITIAL_RECORDS, INITIAL_CAMPAIGNS } from '../data/mockData.js';

const AppContext = createContext(null);

const LS_KEY = 'vacinei_data';

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveState(state) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch {}
}

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = loadState();
    if (saved) return saved;
    return {
      children: INITIAL_CHILDREN,
      records: INITIAL_RECORDS,
      campaigns: INITIAL_CAMPAIGNS,
    };
  });

  useEffect(() => {
    saveState(state);
  }, [state]);

  function addChild(child) {
    setState((s) => ({ ...s, children: [...s.children, child] }));
  }

  function updateChild(updated) {
    setState((s) => ({
      ...s,
      children: s.children.map((c) => (c.id === updated.id ? updated : c)),
    }));
  }

  function removeChild(id) {
    setState((s) => ({
      ...s,
      children: s.children.filter((c) => c.id !== id),
      records: s.records.filter((r) => r.childId !== id),
    }));
  }

  function addRecord(record) {
    setState((s) => ({ ...s, records: [...s.records, record] }));
  }

  function removeRecord(id) {
    setState((s) => ({ ...s, records: s.records.filter((r) => r.id !== id) }));
  }

  return (
    <AppContext.Provider
      value={{
        ...state,
        addChild,
        updateChild,
        removeChild,
        addRecord,
        removeRecord,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
