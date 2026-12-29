import { useEffect, useState } from 'react';
const KEY = 'linkly:history';

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function useLinkHistory() {
  const [links, setLinks] = useState(load);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(links)); } catch { /* storage blocked or full */ }
  }, [links]);
  const add = (link) => setLinks((all) => [link, ...all.filter((l) => l.short !== link.short)].slice(0, 20));
  const remove = (id) => setLinks((all) => all.filter((l) => l.id !== id));
  return { links, add, remove };
}
