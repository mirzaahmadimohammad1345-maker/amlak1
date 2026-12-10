import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Check } from "../components/ui/icons";

const STORAGE_KEY = "horizon:favorites";
const FavoritesContext = createContext(null);

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(readStored);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      /* storage unavailable — favourites stay in memory for this session */
    }
  }, [favorites]);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 2400);
    return () => window.clearTimeout(timer);
  }, [message]);

  const toggle = useCallback((slug, name) => {
    setFavorites((current) => {
      const saved = current.includes(slug);
      setMessage(saved ? `${name} removed from saved homes` : `${name} saved to your list`);
      return saved ? current.filter((item) => item !== slug) : [...current, slug];
    });
  }, []);

  const value = useMemo(
    () => ({
      favorites,
      isFavorite: (slug) => favorites.includes(slug),
      toggle,
      count: favorites.length,
    }),
    [favorites, toggle],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-24 left-1/2 z-[120] -translate-x-1/2 transition-all duration-300 lg:bottom-8 ${
          message ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {message ? (
          <span className="flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-medium text-white shadow-xl">
            <Check className="h-3.5 w-3.5 text-champagne" />
            {message}
          </span>
        ) : null}
      </div>
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used inside FavoritesProvider");
  return context;
}
