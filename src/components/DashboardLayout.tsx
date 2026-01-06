"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useState, useEffect, useTransition, createContext, useContext } from "react";

interface User {
  id: string;
  name?: string | null;
  email?: string | null;
  role: string;
}

interface DashboardLayoutProps {
  user: User;
  children: React.ReactNode;
}

type Language = "en" | "am";

// Language context for dashboard
const LanguageContext = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
}>({ lang: "en", setLang: () => {} });

export const useLanguage = () => useContext(LanguageContext);

const navLabels = {
  en: {
    commandCenter: "Command Center",
    dashboard: "Dashboard",
    users: "Users",
    companions: "Companions",
    bookings: "Bookings",
    venues: "Venues",
    escrow: "Escrow",
    commissions: "Commissions",
    verifications: "Verifications",
    disputes: "Disputes",
    alerts: "Alerts",
    auditLogs: "Audit Logs",
    settings: "Settings",
    messages: "Messages",
    engagements: "Engagements",
    checkIns: "Check-ins",
    panicAlerts: "Panic Alerts",
    reports: "Reports",
    onboarding: "Onboarding",
    myProfile: "My Profile",
    availability: "Availability",
    earnings: "Earnings",
    browseCompanions: "Browse Companions",
    myBookings: "My Bookings",
    signOut: "Sign Out"
  },
  am: {
    commandCenter: "የትዕዛዝ ማዕከል",
    dashboard: "ዳሽቦርድ",
    users: "ተጠቃሚዎች",
    companions: "ጓደኞች",
    bookings: "ቦታ ማስያዣዎች",
    venues: "ቦታዎች",
    escrow: "ኤስክሮ",
    commissions: "ኮሚሽኖች",
    verifications: "ማረጋገጫዎች",
    disputes: "አለመግባባቶች",
    alerts: "ማንቂያዎች",
    auditLogs: "የኦዲት መዝገቦች",
    settings: "ቅንብሮች",
    messages: "መልዕክቶች",
    engagements: "ተሳትፎዎች",
    checkIns: "ቼክ-ኢኖች",
    panicAlerts: "የድንጋጤ ማንቂያዎች",
    reports: "ሪፖርቶች",
    onboarding: "ማስተዋወቅ",
    myProfile: "የእኔ መገለጫ",
    availability: "ተገኝነት",
    earnings: "ገቢዎች",
    browseCompanions: "ጓደኞችን ያስሱ",
    myBookings: "የእኔ ቦታ ማስያዣዎች",
    signOut: "ውጣ"
  }
};

const getNavItems = (lang: Language): Record<string, { label: string; href: string }[]> => {
  const t = navLabels[lang];
  return {
    SUPER_ADMIN: [
      { label: t.commandCenter, href: "/dashboard/admin" },
      { label: t.dashboard, href: "/dashboard" },
      { label: t.users, href: "/dashboard/users" },
      { label: t.companions, href: "/dashboard/companions" },
      { label: t.bookings, href: "/dashboard/bookings" },
      { label: t.venues, href: "/dashboard/venues" },
      { label: t.escrow, href: "/dashboard/escrow" },
      { label: t.commissions, href: "/dashboard/commissions" },
      { label: t.verifications, href: "/dashboard/verifications" },
      { label: t.disputes, href: "/dashboard/disputes" },
      { label: t.alerts, href: "/dashboard/alerts" },
      { label: t.auditLogs, href: "/dashboard/audit-logs" },
      { label: t.settings, href: "/dashboard/settings" }
    ],
    ADMIN: [
      { label: t.dashboard, href: "/dashboard" },
      { label: t.verifications, href: "/dashboard/verifications" },
      { label: t.users, href: "/dashboard/users" },
      { label: t.companions, href: "/dashboard/companions" },
      { label: t.bookings, href: "/dashboard/bookings" },
      { label: t.venues, href: "/dashboard/venues" },
      { label: t.disputes, href: "/dashboard/disputes" },
      { label: t.messages, href: "/dashboard/messages" }
    ],
    SAFETY_OFFICER: [
      { label: t.dashboard, href: "/dashboard" },
      { label: t.engagements, href: "/dashboard/engagements" },
      { label: t.checkIns, href: "/dashboard/check-ins" },
      { label: t.panicAlerts, href: "/dashboard/alerts" },
      { label: t.reports, href: "/dashboard/reports" }
    ],
    COMPANION: [
      { label: t.dashboard, href: "/dashboard" },
      { label: t.onboarding, href: "/dashboard/onboarding" },
      { label: t.myProfile, href: "/dashboard/profile" },
      { label: t.availability, href: "/dashboard/availability" },
      { label: t.bookings, href: "/dashboard/bookings" },
      { label: t.messages, href: "/dashboard/messages" },
      { label: t.earnings, href: "/dashboard/earnings" }
    ],
    MEMBER: [
      { label: t.dashboard, href: "/dashboard" },
      { label: t.browseCompanions, href: "/dashboard/browse" },
      { label: t.myBookings, href: "/dashboard/bookings" },
      { label: t.messages, href: "/dashboard/messages" },
      { label: t.myProfile, href: "/dashboard/profile" }
    ]
  };
};

const roleLabels: Record<Language, Record<string, string>> = {
  en: {
    SUPER_ADMIN: "Super Admin",
    ADMIN: "Admin",
    SAFETY_OFFICER: "Safety Officer",
    COMPANION: "Companion",
    MEMBER: "Member"
  },
  am: {
    SUPER_ADMIN: "ዋና አስተዳዳሪ",
    ADMIN: "አስተዳዳሪ",
    SAFETY_OFFICER: "የደህንነት መኮንን",
    COMPANION: "ጓደኛ",
    MEMBER: "አባል"
  }
};

export default function DashboardLayout({ user, children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isNavigating, setIsNavigating] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  
  const navItems = getNavItems(lang);
  const items = navItems[user.role] || navItems.MEMBER;
  const initials = user.name?.split(" ").map(n => n[0]).join("").toUpperCase() || "U";
  const t = navLabels[lang];

  // Track navigation state
  useEffect(() => {
    setIsNavigating(false);
  }, [pathname]);

  const handleNavClick = (href: string) => {
    if (href !== pathname) {
      setIsNavigating(true);
      startTransition(() => {
        router.push(href);
      });
    }
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="logo">Shark Tank</div>
        
        <nav className="sidebar-nav">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              className={pathname === item.href ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              style={{ 
                opacity: isNavigating && pathname !== item.href ? 0.7 : 1,
                pointerEvents: isNavigating ? "none" : "auto"
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === "en" ? "am" : "en")}
            className="btn-ghost"
            style={{ width: "100%", marginBottom: "0.5rem", padding: "0.5rem", fontSize: "0.85rem" }}
          >
            {lang === "en" ? "🇪🇹 አማርኛ" : "🇺🇸 English"}
          </button>
          
          <div className="user-info">
            <div className="user-avatar">{initials}</div>
            <div className="user-details">
              <div className="name">{user.name || "User"}</div>
              <div className="role">{roleLabels[lang][user.role] || user.role}</div>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="btn-ghost"
            style={{ width: "100%", marginTop: "1rem", padding: "0.5rem" }}
          >
            {t.signOut}
          </button>
        </div>
      </aside>

      <main className="main-content">
        {/* Loading overlay during navigation */}
        {(isPending || isNavigating) && (
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(10,12,16,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100
          }}>
            <div className="loading-spinner" />
          </div>
        )}
        {children}
      </main>

      {(user.role === "COMPANION" || user.role === "MEMBER") && (
        <button className="panic-button" title="Emergency Alert">
          🚨
        </button>
      )}
    </div>
  );
}
