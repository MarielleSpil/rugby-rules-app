import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'wouter';
import { useGetCategories, useGetRules } from '@workspace/api-client-react';
import { useDebounce } from 'use-debounce';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Users, ArrowUpFromLine, ShieldAlert, Ban,
  BookOpen, ChevronRight, AlertTriangle, Scale, Goal,
  MessageCircle, Heart, Clock, Trash2, X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Rule } from '@workspace/api-client-react';
import {
  getFavorites, toggleFavorite, isFavorite, removeFavorite,
  getRecentQuestions, clearRecentQuestions,
  type FavoriteRule, type RecentQuestion
} from '@/lib/storage';

const getCategoryIcon = (iconName: string, className?: string) => {
  const icons: Record<string, React.ElementType> = {
    'scrum': Users,
    'line-out': ArrowUpFromLine,
    'lineout': ArrowUpFromLine,
    'tackle': ShieldAlert,
    'offside': Ban,
    'foul': AlertTriangle,
    'foulplay': AlertTriangle,
    '🟥': AlertTriangle,
    'scoring': Goal,
    'referee': Scale,
  };
  const key = iconName.toLowerCase().replace(/[^a-z]/g, '');
  const IconComponent = icons[key] || icons[iconName] || BookOpen;
  return <IconComponent className={className} />;
};

function RuleCard({
  rule,
  favorited,
  onToggleFavorite,
}: {
  rule: Rule;
  favorited: boolean;
  onToggleFavorite: (rule: Rule) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout="position"
      className="bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all overflow-hidden group"
    >
      <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div
          className="flex-1 cursor-pointer"
          onClick={() => setExpanded(!expanded)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setExpanded(!expanded)}
        >
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="px-2.5 py-1 bg-primary/10 text-primary font-bold text-xs rounded-md uppercase tracking-wider border border-primary/10">
              {rule.lawReference}
            </span>
            <span className="text-xs font-semibold text-muted-foreground bg-muted px-2.5 py-1 rounded-md uppercase tracking-wider">
              {rule.category}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {rule.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
            {rule.summary}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <button
            onClick={() => onToggleFavorite(rule)}
            className={cn(
              "p-2 rounded-full transition-all",
              favorited
                ? "text-red-500 bg-red-50 hover:bg-red-100"
                : "text-muted-foreground hover:text-red-400 hover:bg-red-50"
            )}
            aria-label={favorited ? "Verwijder uit favorieten" : "Sla op als favoriet"}
          >
            <Heart className={cn("w-4 h-4", favorited && "fill-current")} />
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className={cn(
              "p-2.5 rounded-full transition-all duration-300",
              expanded
                ? "bg-primary text-primary-foreground rotate-90 shadow-sm"
                : "bg-primary/5 text-primary group-hover:bg-primary/15"
            )}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="px-5 sm:px-6 pb-6 overflow-hidden"
          >
            <div className="pt-5 mt-2 border-t border-border">
              <h4 className="font-bold text-sm text-foreground mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" />
                Volledige regeltekst
              </h4>
              <div className="text-sm sm:text-base text-muted-foreground whitespace-pre-wrap leading-relaxed bg-muted/30 p-4 rounded-xl border border-border/50">
                {rule.fullText}
              </div>
              {rule.relatedLaws && rule.relatedLaws.length > 0 && (
                <div className="mt-5 flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-foreground uppercase tracking-wider">Gerelateerde wetten:</span>
                  {rule.relatedLaws.map(law => (
                    <span key={law} className="text-xs px-2.5 py-1 bg-muted rounded-md text-muted-foreground font-semibold border border-border/50 hover:bg-muted/80 cursor-default transition-colors">
                      {law}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function FavoriteCard({
  fav,
  onRemove,
  onClick,
}: {
  fav: FavoriteRule;
  onRemove: (id: string) => void;
  onClick: (fav: FavoriteRule) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="flex items-start gap-3 bg-card rounded-xl border border-border p-3 group hover:border-primary/30 transition-colors cursor-pointer"
      onClick={() => onClick(fav)}
    >
      <div className="shrink-0 p-1.5 bg-red-50 rounded-lg">
        <Heart className="w-4 h-4 text-red-500 fill-current" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-bold text-primary mb-0.5">{fav.lawReference}</div>
        <div className="text-sm font-semibold text-foreground truncate">{fav.title}</div>
        <div className="text-xs text-muted-foreground truncate">{fav.summary}</div>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(fav.id); }}
        className="shrink-0 p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors opacity-0 group-hover:opacity-100"
        aria-label="Verwijder favoriet"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}

export default function Home() {
  const [, navigate] = useLocation();
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 400);
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<FavoriteRule[]>([]);
  const [recentQuestions, setRecentQuestions] = useState<RecentQuestion[]>([]);
  const [favoritedIds, setFavoritedIds] = useState<Set<string>>(new Set());
  const [scrollToRuleId, setScrollToRuleId] = useState<string | null>(null);

  const { data: categories, isLoading: catsLoading } = useGetCategories();
  const { data: rules, isLoading: rulesLoading } = useGetRules({
    category: selectedCat || undefined,
    search: debouncedSearch || undefined,
  });

  const loadStorage = useCallback(() => {
    const favs = getFavorites();
    setFavorites(favs);
    setFavoritedIds(new Set(favs.map((f) => f.id)));
    setRecentQuestions(getRecentQuestions());
  }, []);

  useEffect(() => {
    loadStorage();
    const handler = () => loadStorage();
    window.addEventListener('storage', handler);
    window.addEventListener('rugby_storage_update', handler);
    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener('rugby_storage_update', handler);
    };
  }, [loadStorage]);

  const handleToggleFavorite = (rule: Rule) => {
    toggleFavorite({
      id: rule.id,
      title: rule.title,
      summary: rule.summary,
      lawReference: rule.lawReference,
      category: rule.category,
    });
    loadStorage();
  };

  const handleRemoveFavorite = (id: string) => {
    removeFavorite(id);
    loadStorage();
  };

  const handleFavoriteClick = (fav: FavoriteRule) => {
    setSelectedCat(fav.category);
    setScrollToRuleId(fav.id);
    setTimeout(() => {
      document.getElementById(`rule-${fav.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
  };

  const handleRecentQuestionClick = (q: string) => {
    navigate(`/chat?q=${encodeURIComponent(q)}`);
  };

  const handleAskQuestion = () => {
    navigate('/chat');
  };

  return (
    <div className="w-full pb-20">
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-primary/10 via-background to-background pt-10 pb-8 px-4 sm:px-6 lg:px-8 border-b border-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-foreground tracking-tight leading-tight">
              Master the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">Laws of Rugby</span>
            </h1>
            <p className="mt-3 sm:mt-6 text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Search the official rulebook or ask our AI assistant for instant clarifications.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 sm:mt-10 relative max-w-2xl mx-auto group"
          >
            <div className="absolute inset-y-0 left-0 pl-4 sm:pl-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            </div>
            <input
              type="text"
              readOnly
              className="block w-full pl-12 sm:pl-14 pr-4 py-4 sm:py-5 rounded-2xl border-2 border-border bg-card text-base sm:text-lg focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-sm placeholder:text-muted-foreground font-medium cursor-pointer"
              placeholder="Zoek regels, bijv. 'hoge tackle', 'knock-on'..."
              onClick={() => navigate('/search')}
              onKeyDown={(e) => { if (e.key === 'Enter') navigate('/search'); }}
            />
            {false && (
              <button
                className="absolute inset-y-0 right-4 flex items-center text-sm font-semibold text-muted-foreground hover:text-foreground"
              >
                Wis
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-4">Categorieën</h2>
        {catsLoading ? (
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-24 bg-card rounded-2xl border border-border animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {categories?.map((c, i) => {
              const isSelected = selectedCat === c.id;
              return (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={c.id}
                  onClick={() => { setSelectedCat(isSelected ? null : c.id); setSearch(""); }}
                  className={cn(
                    "flex flex-col items-center p-3 sm:p-5 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
                    isSelected
                      ? "border-primary bg-primary/5 shadow-md -translate-y-1"
                      : "border-border bg-card hover:border-primary/30 hover:shadow-md hover:-translate-y-1"
                  )}
                >
                  <div className={cn(
                    "p-3 rounded-xl mb-2 transition-colors duration-300",
                    isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  )}>
                    {getCategoryIcon(c.icon, "w-5 h-5 sm:w-6 sm:h-6")}
                  </div>
                  <h3 className={cn("font-bold text-xs sm:text-sm text-center", isSelected ? "text-primary" : "text-foreground")}>
                    {c.name}
                  </h3>
                  <span className="text-xs font-semibold text-muted-foreground mt-1 uppercase tracking-wider">
                    {c.ruleCount}
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}
      </section>

      {/* Stel een vraag CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={handleAskQuestion}
          className="w-full flex items-center justify-center gap-3 bg-primary text-primary-foreground font-bold text-base sm:text-lg py-4 px-6 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all"
        >
          <MessageCircle className="w-5 h-5" />
          Stel een vraag aan de AI-assistent
        </motion.button>
      </section>

      {/* Recent questions + Favorites row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* Recente vragen */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Recente vragen
            </h3>
            {recentQuestions.length > 0 && (
              <button
                onClick={() => { clearRecentQuestions(); loadStorage(); }}
                className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" /> Wis alles
              </button>
            )}
          </div>
          {recentQuestions.length === 0 ? (
            <p className="text-xs text-muted-foreground py-4 text-center">
              Nog geen vragen gesteld.<br />Tik op "Stel een vraag" om te beginnen.
            </p>
          ) : (
            <ul className="space-y-2">
              <AnimatePresence>
                {recentQuestions.map((q) => (
                  <motion.li
                    key={q.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <button
                      onClick={() => handleRecentQuestionClick(q.text)}
                      className="w-full text-left text-sm text-foreground hover:text-primary bg-muted/50 hover:bg-primary/5 rounded-xl px-3 py-2.5 transition-colors flex items-center gap-2 border border-transparent hover:border-primary/20"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                      <span className="truncate">{q.text}</span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>

        {/* Opgeslagen favorieten */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500" />
              Opgeslagen favorieten
            </h3>
            <span className="text-xs text-muted-foreground">{favorites.length} opgeslagen</span>
          </div>
          {favorites.length === 0 ? (
            <p className="text-xs text-muted-foreground py-4 text-center">
              Nog geen favorieten opgeslagen.<br />Tik op het hartje bij een regel.
            </p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              <AnimatePresence>
                {favorites.map((fav) => (
                  <FavoriteCard
                    key={fav.id}
                    fav={fav}
                    onRemove={handleRemoveFavorite}
                    onClick={handleFavoriteClick}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Rules list */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
            {selectedCat
              ? `${categories?.find(c => c.id === selectedCat)?.name} — Regels`
              : 'Alle regels'}
            {debouncedSearch && (
              <span className="text-muted-foreground font-medium"> voor "{debouncedSearch}"</span>
            )}
          </h2>
          <div className="flex items-center gap-2">
            {selectedCat && (
              <button
                onClick={() => setSelectedCat(null)}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Wis filter
              </button>
            )}
            {!rulesLoading && (
              <span className="bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-bold border border-primary/20">
                {rules?.length || 0} regels
              </span>
            )}
          </div>
        </div>

        {rulesLoading ? (
          <div className="grid gap-4">
            {[1, 2, 3].map(i => <div key={i} className="h-36 bg-card rounded-2xl border border-border animate-pulse" />)}
          </div>
        ) : rules?.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-center py-16 px-6 bg-card rounded-3xl border-2 border-border border-dashed"
          >
            <Search className="w-10 h-10 text-muted-foreground opacity-40 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-foreground">Geen regels gevonden</h3>
            <p className="text-muted-foreground mt-2">Probeer een andere zoekterm of categorie.</p>
            <button
              onClick={() => { setSearch(""); setSelectedCat(null); }}
              className="mt-5 px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-sm"
            >
              Wis filters
            </button>
          </motion.div>
        ) : (
          <div className="grid gap-4">
            <AnimatePresence mode="popLayout">
              {rules?.map((rule) => (
                <div key={rule.id} id={`rule-${rule.id}`} className={cn(scrollToRuleId === rule.id && "ring-2 ring-primary ring-offset-2 rounded-2xl")}>
                  <RuleCard
                    rule={rule}
                    favorited={favoritedIds.has(rule.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                </div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>
    </div>
  );
}
