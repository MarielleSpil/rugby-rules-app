import { useState } from 'react';
import { useSearch, useLocation } from 'wouter';
import { useGetRules } from '@workspace/api-client-react';
import { useDebounce } from 'use-debounce';
import { motion, AnimatePresence } from 'framer-motion';
import { Search as SearchIcon, BookOpen, ChevronRight, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Rule } from '@workspace/api-client-react';
import { toggleFavorite, isFavorite } from '@/lib/storage';

function ResultCard({ rule }: { rule: Rule }) {
  const [, navigate] = useLocation();
  const [favorited, setFavorited] = useState(() => isFavorite(rule.id));

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    const result = toggleFavorite({
      id: rule.id,
      title: rule.title,
      summary: rule.summary,
      lawReference: rule.lawReference,
      category: rule.category,
    });
    setFavorited(result);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group"
      onClick={() => navigate(`/rules/${rule.id}`)}
    >
      <div className="flex items-center gap-3 p-4">
        <div className="flex-1 min-w-0">
          {/* Law + category labels */}
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary/10 text-primary font-bold text-xs rounded-md border border-primary/15 uppercase tracking-wide">
              <BookOpen className="w-3 h-3" />
              {rule.lawReference}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 bg-muted text-muted-foreground font-semibold text-xs rounded-md uppercase tracking-wide">
              {rule.category === 'foulplay' ? 'Foul play'
                : rule.category.charAt(0).toUpperCase() + rule.category.slice(1)}
            </span>
          </div>
          {/* Title */}
          <h3 className="text-sm font-bold text-foreground leading-snug mb-1 group-hover:text-primary transition-colors">
            {rule.title}
          </h3>
          {/* Summary */}
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {rule.simpleExplanation ?? rule.summary}
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={handleFavorite}
            className={cn(
              "p-1.5 rounded-full transition-all",
              favorited
                ? "text-red-500 bg-red-50"
                : "text-muted-foreground hover:text-red-400 hover:bg-red-50"
            )}
            aria-label="Favoriet"
          >
            <Heart className={cn("w-4 h-4", favorited && "fill-current")} />
          </button>
          <div className="p-1.5 rounded-full text-muted-foreground group-hover:text-primary transition-colors">
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Search() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const [query, setQuery] = useState(params.get('q') || '');
  const [debouncedQuery] = useDebounce(query, 300);

  const { data: results, isLoading } = useGetRules(
    debouncedQuery.trim() ? { search: debouncedQuery } : {}
  );

  const hasQuery = debouncedQuery.trim().length > 0;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6 pb-20">
      {/* Search field */}
      <div className="relative mb-6 group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
        </div>
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Zoek op regel, wet of categorie..."
          className="block w-full pl-12 pr-16 py-4 rounded-2xl border-2 border-border bg-card text-base focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-sm placeholder:text-muted-foreground font-medium"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute inset-y-0 right-4 flex items-center text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            Wis
          </button>
        )}
      </div>

      {/* State: empty */}
      {!hasQuery && (
        <div className="text-center py-16 text-muted-foreground">
          <SearchIcon className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium">Type een zoekterm om regels te vinden</p>
          <p className="text-xs mt-1 opacity-70">Bijv. "tackle", "Law 15", "offside"</p>
        </div>
      )}

      {/* State: loading */}
      {hasQuery && isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-[88px] bg-card rounded-2xl border border-border animate-pulse" />
          ))}
        </div>
      )}

      {/* State: no results */}
      {hasQuery && !isLoading && results?.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-sm font-medium">Geen resultaten voor "<span className="text-foreground">{debouncedQuery}</span>"</p>
          <p className="text-xs mt-1 opacity-70">Probeer een andere term.</p>
        </div>
      )}

      {/* Results */}
      {hasQuery && !isLoading && results && results.length > 0 && (
        <>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {results.length} {results.length === 1 ? 'resultaat' : 'resultaten'}
          </p>
          <div className="space-y-2.5">
            <AnimatePresence mode="popLayout">
              {results.map((rule) => (
                <ResultCard key={rule.id} rule={rule} />
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
}
