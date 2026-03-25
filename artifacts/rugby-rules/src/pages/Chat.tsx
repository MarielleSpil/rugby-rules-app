import { useState, useRef, useEffect } from 'react';
import { useSearch, useLocation } from 'wouter';
import { useChatAboutRugby } from '@workspace/api-client-react';
import {
  Send, BookOpen, AlertTriangle, Bookmark,
  CheckCircle2, HelpCircle, ChevronRight, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { saveRecentQuestion } from '@/lib/storage';
import type { ChatResponse, SourceReference } from '@workspace/api-client-react';

const EXAMPLE_QUESTIONS = [
  "Wanneer is een tackle gevaarlijk?",
  "Mag je de bal uit een ruck pakken?",
  "Wat gebeurt er bij knock-on?",
];

type QAPair = {
  id: string;
  question: string;
  response: ChatResponse;
};

function SourceBadge({ source }: { source: SourceReference }) {
  return (
    <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-xl border border-border/60 text-sm">
      <BookOpen className="w-4 h-4 text-primary shrink-0 mt-0.5" />
      <div>
        <div className="font-bold text-foreground text-xs mb-0.5">
          {source.law} — {source.title}
        </div>
        <div className="text-muted-foreground leading-relaxed text-xs italic">
          "{source.excerpt}"
        </div>
      </div>
    </div>
  );
}

function AnswerCard({ pair, onSave, onViewRule }: {
  pair: QAPair;
  onSave: (pair: QAPair) => void;
  onViewRule: (law: string) => void;
}) {
  const [saved, setSaved] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const res = pair.response;
  const confident = res.confident !== false;
  const primaryLaw = res.sources?.[0]?.law ?? null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      {/* Question label */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
          <HelpCircle className="w-3.5 h-3.5 text-primary" />
        </div>
        <p className="text-sm font-semibold text-foreground">{pair.question}</p>
      </div>

      {/* Answer card */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm ml-2">

        {/* Confidence strip */}
        <div className={cn(
          "flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b",
          confident
            ? "bg-green-50 border-green-100 text-green-700"
            : "bg-amber-50 border-amber-100 text-amber-700"
        )}>
          {confident
            ? <><CheckCircle2 className="w-3.5 h-3.5" /> Gebaseerd op officiële World Rugby Laws</>
            : <><AlertTriangle className="w-3.5 h-3.5" /> Ik weet het niet zeker op basis van de bron</>
          }
        </div>

        <div className="p-4 space-y-4">
          {/* Short answer */}
          {res.shortAnswer && (
            <div>
              <p className="text-base font-bold text-foreground leading-snug">
                {res.shortAnswer}
              </p>
            </div>
          )}

          {/* Law references */}
          {res.sources?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {res.sources.map((s, i) => (
                <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary/10 text-primary text-xs font-bold rounded-md border border-primary/15 uppercase tracking-wide">
                  <BookOpen className="w-3 h-3" />
                  {s.law}
                </span>
              ))}
            </div>
          )}

          {/* Extra explanation (collapsible) */}
          <div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronRight className={cn("w-3.5 h-3.5 transition-transform", expanded && "rotate-90")} />
              {expanded ? "Verberg uitleg" : "Meer uitleg"}
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {res.answer}
                  </p>
                  {res.sources?.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Bronnen</p>
                      {res.sources.map((s, i) => (
                        <SourceBadge key={i} source={s} />
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-1">
            {primaryLaw && (
              <button
                onClick={() => onViewRule(primaryLaw)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border-2 border-primary text-primary text-xs font-bold hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Bekijk officiële regel
              </button>
            )}
            <button
              onClick={() => { setSaved(true); onSave(pair); }}
              disabled={saved}
              className={cn(
                "flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border-2 text-xs font-bold transition-all",
                saved
                  ? "border-green-500 bg-green-50 text-green-700 cursor-default"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary"
              )}
            >
              <Bookmark className={cn("w-3.5 h-3.5", saved && "fill-current")} />
              {saved ? "Opgeslagen" : "Opslaan"}
            </button>
          </div>

          {/* Related follow-up questions */}
          {res.relatedQuestions?.length > 0 && (
            <div className="pt-1 border-t border-border/50">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Gerelateerde vragen</p>
              <div className="flex flex-col gap-1.5">
                {res.relatedQuestions.slice(0, 3).map((q, i) => (
                  <button
                    key={i}
                    className="text-left text-xs text-primary font-semibold hover:underline flex items-center gap-1"
                  >
                    <ChevronRight className="w-3 h-3 shrink-0" />
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Chat() {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const prefillQuestion = params.get('q') || '';

  const [input, setInput] = useState('');
  const [sentPrefill, setSentPrefill] = useState(false);
  const [pairs, setPairs] = useState<QAPair[]>([]);
  const [pending, setPending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatMutation = useChatAboutRugby();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [pairs, pending]);

  const handleSend = (question?: string) => {
    const q = (question ?? input).trim();
    if (!q || pending) return;
    setInput('');
    setPending(true);

    saveRecentQuestion(q);
    window.dispatchEvent(new Event('rugby_storage_update'));

    chatMutation.mutate({ data: { question: q } }, {
      onSuccess: (res: ChatResponse) => {
        setPairs(prev => [...prev, {
          id: Date.now().toString(),
          question: q,
          response: res,
        }]);
        setPending(false);
      },
      onError: () => {
        setPending(false);
        toast({
          title: "Verbindingsfout",
          description: "Kon de AI-assistent niet bereiken. Probeer het opnieuw.",
          variant: "destructive",
        });
      },
    });
  };

  useEffect(() => {
    if (prefillQuestion && !sentPrefill) {
      setSentPrefill(true);
      const timer = setTimeout(() => handleSend(prefillQuestion), 400);
      return () => clearTimeout(timer);
    }
  }, [prefillQuestion, sentPrefill]);

  const handleSave = (pair: QAPair) => {
    saveRecentQuestion(pair.question);
    toast({ title: "Opgeslagen", description: "Antwoord bewaard in je favorieten." });
  };

  const handleViewRule = (law: string) => {
    navigate(`/search?q=${encodeURIComponent(law)}`);
  };

  const isEmpty = pairs.length === 0 && !pending;

  return (
    <div className="flex-1 flex flex-col w-full max-w-2xl mx-auto h-full min-h-0">

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 min-h-0">

        {/* Empty state: example questions */}
        {isEmpty && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center pt-4 pb-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-xl font-display font-bold text-foreground mb-1">
              Stel een vraag
            </h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              Stel een vraag in gewone taal — elk antwoord bevat een verwijzing naar de officiële wet.
            </p>

            <div className="w-full max-w-sm space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                Voorbeeldvragen
              </p>
              {EXAMPLE_QUESTIONS.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  className="w-full text-left px-4 py-3.5 bg-card border-2 border-border rounded-2xl text-sm font-semibold text-foreground hover:border-primary hover:bg-primary/5 transition-all flex items-center justify-between group"
                >
                  <span>{q}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Q&A pairs */}
        <div className="space-y-8">
          <AnimatePresence initial={false}>
            {pairs.map((pair) => (
              <AnswerCard
                key={pair.id}
                pair={pair}
                onSave={handleSave}
                onViewRule={handleViewRule}
              />
            ))}
          </AnimatePresence>

          {/* Loading state */}
          {pending && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 py-2"
            >
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce [animation-delay:0.15s]" />
                <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce [animation-delay:0.3s]" />
              </div>
              <span className="text-sm text-muted-foreground font-medium">Antwoord zoeken...</span>
            </motion.div>
          )}
        </div>

        <div ref={bottomRef} className="h-4" />
      </div>

      {/* Fixed input area at bottom */}
      <div className="shrink-0 bg-background/90 backdrop-blur-xl border-t border-border px-4 py-4 shadow-[0_-8px_30px_-12px_rgba(0,0,0,0.08)]">
        <div className="relative flex items-end gap-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Stel een vraag over de rugbyregels..."
            rows={1}
            className="w-full max-h-32 min-h-[52px] resize-none rounded-2xl bg-card border-2 border-border px-4 py-3.5 pr-14 text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-sm placeholder:text-muted-foreground font-medium"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || pending}
            className="absolute right-2 bottom-2 p-2 bg-primary text-primary-foreground rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-md transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-center text-[10px] text-muted-foreground mt-2">
          <kbd className="font-sans px-1 py-0.5 bg-muted rounded border border-border/50">Enter</kbd> versturen · <kbd className="font-sans px-1 py-0.5 bg-muted rounded border border-border/50">Shift+Enter</kbd> nieuwe regel
        </p>
      </div>
    </div>
  );
}
