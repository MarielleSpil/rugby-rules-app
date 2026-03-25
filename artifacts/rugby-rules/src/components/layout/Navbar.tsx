import { Link, useLocation } from "wouter";
import { Book, MessageSquare, Search, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center gap-2.5 font-display font-bold text-xl text-foreground hover:opacity-80 transition-opacity group"
        >
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
            <Book className="w-5 h-5" />
          </div>
          Rugby<span className="text-primary">Rules</span>
        </Link>

        <nav className="flex items-center gap-1.5 bg-muted/60 p-1.5 rounded-2xl border border-border/50">
          <Link
            href="/"
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2",
              location === '/' 
                ? "bg-card text-foreground shadow-sm border border-border/50" 
                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            )}
          >
            <Book className="w-4 h-4" />
            <span className="hidden sm:inline">Rules</span>
          </Link>
          <Link
            href="/search"
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2",
              location === '/search'
                ? "bg-card text-foreground shadow-sm border border-border/50"
                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            )}
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Zoeken</span>
          </Link>
          <Link
            href="/chat"
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2",
              location === '/chat' 
                ? "bg-card text-foreground shadow-sm border border-border/50" 
                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            )}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">AI Assistant</span>
          </Link>
          <Link
            href="/account"
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2",
              location === '/account'
                ? "bg-card text-foreground shadow-sm border border-border/50"
                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            )}
          >
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Account</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
