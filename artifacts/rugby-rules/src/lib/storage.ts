export type RecentQuestion = {
  id: string;
  text: string;
  askedAt: number;
};

export type FavoriteRule = {
  id: string;
  title: string;
  summary: string;
  lawReference: string;
  category: string;
  savedAt: number;
};

const RECENT_KEY = "rugby_recent_questions";
const FAVORITES_KEY = "rugby_favorites";
const MAX_RECENT = 5;
const MAX_FAVORITES = 20;

export function getRecentQuestions(): RecentQuestion[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveRecentQuestion(text: string): void {
  const existing = getRecentQuestions().filter((q) => q.text !== text);
  const updated = [
    { id: Date.now().toString(), text, askedAt: Date.now() },
    ...existing,
  ].slice(0, MAX_RECENT);
  localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
}

export function clearRecentQuestions(): void {
  localStorage.removeItem(RECENT_KEY);
}

export function getFavorites(): FavoriteRule[] {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch {
    return [];
  }
}

export function toggleFavorite(rule: Omit<FavoriteRule, "savedAt">): boolean {
  const existing = getFavorites();
  const idx = existing.findIndex((f) => f.id === rule.id);
  if (idx !== -1) {
    existing.splice(idx, 1);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(existing));
    return false;
  } else {
    const updated = [{ ...rule, savedAt: Date.now() }, ...existing].slice(
      0,
      MAX_FAVORITES
    );
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return true;
  }
}

export function isFavorite(id: string): boolean {
  return getFavorites().some((f) => f.id === id);
}

export function removeFavorite(id: string): void {
  const updated = getFavorites().filter((f) => f.id !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
}
