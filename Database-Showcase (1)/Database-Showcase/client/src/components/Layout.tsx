import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  Users, 
  GraduationCap, 
  Building2, 
  History,
  Menu,
  X,
  BookMarked
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Vue d'ensemble", icon: LayoutDashboard, href: "/" },
  { label: "Emploi du temps", icon: Calendar, href: "/timetable" },
  { label: "Vœux", icon: BookMarked, href: "/wishes" },
  { label: "Enseignants", icon: Users, href: "/teachers" },
  { label: "Classes & Filières", icon: GraduationCap, href: "/classes" },
  { label: "Salles & Creneaux", icon: Building2, href: "/resources" },
  { label: "Unités d'Enseignement", icon: BookOpen, href: "/ues" },
  { label: "Historique", icon: History, href: "/history" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-secondary/30 flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-border h-screen sticky top-0 overflow-y-auto">
        <div className="p-8 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/25">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-foreground">UnivManager</h1>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Administration</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = location === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
                  isActive 
                    ? "bg-primary/10 text-primary shadow-sm" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className={cn(
                  "h-5 w-5 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                )} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 mt-auto border-t border-border/50">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 text-white shadow-lg">
            <p className="text-xs font-medium text-slate-300 mb-1">Session active</p>
            <p className="text-sm font-semibold truncate">Administrateur</p>
            <button className="mt-3 text-xs bg-white/10 hover:bg-white/20 transition-colors px-3 py-1.5 rounded-lg w-full text-center">
              Déconnexion
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
          <div className="bg-white w-72 h-full shadow-2xl p-4 flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <span className="font-display font-bold text-xl">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 hover:bg-muted rounded-full">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium",
                    location === item.href ? "bg-primary/10 text-primary" : "text-muted-foreground"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-white border-b border-border flex items-center justify-between px-4 sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-white">
              <GraduationCap className="h-4 w-4" />
            </div>
            <span className="font-display font-bold text-lg">UnivManager</span>
          </div>
          <button onClick={() => setMobileMenuOpen(true)} className="p-2 hover:bg-muted rounded-lg">
            <Menu className="h-6 w-6" />
          </button>
        </header>

        {/* Page Scroll Area */}
        <div className="flex-1 overflow-y-auto bg-slate-50/50 p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
