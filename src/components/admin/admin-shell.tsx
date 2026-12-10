"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { logoutAction } from "@/app/admin/actions/auth";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Activity,
  FileText,
  BarChart3,
  Briefcase,
  FolderKanban,
  Images,
  Users,
  Handshake,
  Award,
  HelpCircle,
  Newspaper,
  History,
  ListChecks,
  Mail,
  Send,
  Settings,
  Globe,
  LogOut,
  Sun,
  Moon,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";

const NAV_LINKS = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/admin/analytics", label: "Statistiques & Trafic", icon: Activity },
  { href: "/admin/sections", label: "Sections d'accueil", icon: FileText },
  { href: "/admin/stats", label: "Chiffres clés", icon: BarChart3 },
  { href: "/admin/services", label: "Métiers / Services", icon: Briefcase },
  { href: "/admin/projects", label: "Projets / Références", icon: FolderKanban },
  { href: "/admin/gallery", label: "Galerie chantiers", icon: Images },
  { href: "/admin/team", label: "Équipe", icon: Users },
  { href: "/admin/partners", label: "Partenaires", icon: Handshake },
  { href: "/admin/testimonials", label: "Attestations", icon: Award },
  { href: "/admin/faqs", label: "FAQ (Pourquoi nous)", icon: HelpCircle },
  { href: "/admin/posts", label: "Actualités", icon: Newspaper },
  { href: "/admin/timeline", label: "Historique (2008–2026)", icon: History },
  { href: "/admin/process", label: "Méthode (4 étapes)", icon: ListChecks },
  { href: "/admin/messages", label: "Messages reçus", icon: Mail },
  { href: "/admin/newsletter", label: "Newsletter", icon: Send },
  { href: "/admin/seo", label: "SEO & GEO (IA)", icon: Globe },
  { href: "/admin/settings", label: "Réglages & Sécurité", icon: Settings },
];

export function AdminShell({
  userEmail,
  unreadCount,
  children,
}: {
  userEmail: string;
  unreadCount: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <div className="h-10 w-10 rounded-xl border border-border bg-white p-1 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-sgi.jpeg"
            alt="SGI"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <div className="font-display text-sm font-black truncate">
            SGI Admin
          </div>
          <div className="text-[11px] text-muted-foreground truncate">
            {userEmail}
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_LINKS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors",
                active
                  ? "bg-sgi-blue text-white shadow-xs"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.href === "/admin/messages" && unreadCount > 0 && (
                <span className="rounded-full bg-sgi-red px-2 py-0.5 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3 space-y-2">
        <Link
          href="/fr"
          target="_blank"
          className="flex items-center justify-between rounded-xl border border-border px-3 py-2 text-xs font-semibold hover:bg-muted transition-colors"
        >
          <span>Voir le site public</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <form action={logoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-sgi-red hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Déconnexion</span>
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/40 text-foreground flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-border bg-card sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/50"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-72 h-full bg-card border-r border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end p-2">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-lg hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-border bg-card/90 backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Ouvrir le menu"
              className="lg:hidden rounded-lg border border-border p-2 hover:bg-muted"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-display text-sm font-bold text-foreground">
              SALEM GROUP INTERNATIONAL — Dashboard
            </span>
          </div>

          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Basculer thème clair/sombre"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-muted cursor-pointer"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">Mode clair</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-sgi-blue" />
                <span className="hidden sm:inline">Mode sombre</span>
              </>
            )}
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
