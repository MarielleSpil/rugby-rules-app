import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, BookOpen, Heart, Lightbulb,
  FileText, Link2, CheckCircle2, Loader2, AlertTriangle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toggleFavorite, isFavorite } from '@/lib/storage';
import type { Rule } from '@workspace/api-client-react';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

async function fetchRule(id: string): Promise<Rule> {
  const res = await fetch(`${BASE}/api/rugby/rules/${id}`);
  if (!res.ok) throw new Error('Regel niet gevonden');
  return res.json();
}

const CATEGORY_LABEL: Record<string, string> = {
  tackle: 'Tackle',
  scrum: 'Scrum',
  lineout: 'Line-out',
  offside: 'Offside',
  foulplay: 'Foul play',
};

export default function RuleDetail() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const [rule, setRule] = useState<Rule | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetchRule(id)
      .then((r) => {
        setRule(r);
        setFavorited(isFavorite(r.id));
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  const handleFavorite = () => {
    if (!rule) return;
    const result = toggleFavorite({
      id: rule.id,
      title: rule.title,
      summary: rule.summary,
      lawReference: rule.lawReference,
      category: rule.category,
    });
    setFavorited(result);
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-sm font-medium">Regel laden...</p>
        </div>
      </div>
    );
  }

  if (error || !rule) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="text-center">
          <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
          <p className="font-bold text-foreground mb-1">Regel niet gevonden</p>
          <p className="text-sm text-muted-foreground mb-4">De gevraagde regel bestaat niet of is verwijderd.</p>
          <button
            onClick={() => navigate('/search')}
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-bold"
          >
            Terug naar zoeken
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full max-w-2xl mx-auto px-4 py-6 pb-20"
    >
      {/* Back button */}
      <button
        onClick={() => window.history.back()}
        className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground mb-5 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Terug
      </button>

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary font-bold text-sm rounded-lg border border-primary/15 uppercase tracking-wide">
              <BookOpen className="w-3.5 h-3.5" />
              {rule.lawReference}
            </span>
            <span className="px-2.5 py-1.5 bg-muted text-muted-foreground font-semibold text-xs rounded-lg uppercase tracking-wide">
              {CATEGORY_LABEL[rule.category] ?? rule.category}
            </span>
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground leading-snug">
            {rule.title}
          </h1>
        </div>

        {/* Favorite button */}
        <button
          onClick={handleFavorite}
          className={cn(
            "shrink-0 p-2.5 rounded-xl border-2 transition-all",
            favorited
              ? "border-red-400 bg-red-50 text-red-500"
              : "border-border text-muted-foreground hover:border-red-300 hover:text-red-400 hover:bg-red-50"
          )}
          aria-label={favorited ? "Verwijder uit favorieten" : "Opslaan als favoriet"}
        >
          <Heart className={cn("w-5 h-5", favorited && "fill-current")} />
        </button>
      </div>

      <div className="space-y-5">
        {/* Simple explanation */}
        {rule.simpleExplanation && (
          <section className="bg-primary/5 border border-primary/15 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
              <h2 className="text-sm font-bold text-primary uppercase tracking-wider">Eenvoudige uitleg</h2>
            </div>
            <p className="text-foreground font-medium leading-relaxed">
              {rule.simpleExplanation}
            </p>
          </section>
        )}

        {/* Summary (fallback if no simpleExplanation) */}
        {!rule.simpleExplanation && (
          <section className="bg-primary/5 border border-primary/15 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
              <h2 className="text-sm font-bold text-primary uppercase tracking-wider">Samenvatting</h2>
            </div>
            <p className="text-foreground font-medium leading-relaxed">{rule.summary}</p>
          </section>
        )}

        {/* Official text */}
        <section className="bg-card border border-border rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Officiële tekst</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed italic border-l-2 border-primary/30 pl-4">
            {rule.fullText}
          </p>
        </section>

        {/* Situaties / examples */}
        {rule.examples && rule.examples.length > 0 && (
          <section className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
              <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Voorbeeldsituaties</h2>
            </div>
            <ul className="space-y-3">
              {rule.examples.map((ex, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground leading-relaxed">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-amber-100 text-amber-700 font-bold text-xs flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Related rules */}
        {rule.relatedLaws && rule.relatedLaws.length > 0 && (
          <section className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Link2 className="w-4 h-4 text-muted-foreground shrink-0" />
              <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Gerelateerde regels</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {rule.relatedLaws.map((law) => (
                <button
                  key={law}
                  onClick={() => navigate(`/search?q=${encodeURIComponent(law)}`)}
                  className="px-3 py-2 rounded-xl bg-muted hover:bg-primary/10 hover:text-primary border border-border hover:border-primary/20 text-sm font-bold text-muted-foreground transition-all"
                >
                  {law}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Ask AI CTA */}
        <button
          onClick={() => navigate(`/chat?q=${encodeURIComponent(`Leg ${rule.lawReference} uit — ${rule.title}`)}`)}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity shadow-md"
        >
          <BookOpen className="w-4 h-4" />
          Stel een vraag over deze regel aan de AI
        </button>
      </div>
    </motion.div>
  );
}
