import { useSyncExternalStore } from "react";
import { recipes } from "./recipes";

const key = "plate-recipe-book-v1";
const updated = "plate-recipe-book-changed";
type Book = { saved: string[]; shopping: string[]; checked: string[] };
const empty: Book = { saved: [], shopping: [], checked: [] };
let memory: string | null = null;

function snapshot() {
  if (memory !== null) return memory;
  try { return localStorage.getItem(key) ?? ""; } catch { return ""; }
}

function decode(raw: string): Book {
  try {
    const data = JSON.parse(raw);
    const strings = (v: unknown): string[] => Array.isArray(v) ? [...new Set(v.filter((s): s is string => typeof s === "string"))] : [];
    return { saved: strings(data.saved).filter(n => Object.hasOwn(recipes, n)), shopping: strings(data.shopping), checked: strings(data.checked) };
  } catch { return empty; }
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(updated, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(updated, notify);
  };
}

export function useRecipeBook() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "");
  function change(update: (book: Book) => Book) {
    const next = JSON.stringify(update(decode(snapshot())));
    try { localStorage.setItem(key, next); memory = null; } catch { memory = next; }
    window.dispatchEvent(new Event(updated));
  }
  return { book: decode(raw), change };
}

