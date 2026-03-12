import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Bell, Home, FileText, Archive, LogOut, Menu, X, Plus, ClipboardList, Search } from "lucide-react";

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, unreadCount } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!user) return null;

  const isAdmin = user.role === "admin";

  const studentLinks = [
    { to: "/dashboard", label: "Dashboard", icon: Home },
    { to: "/report", label: "Report Item", icon: Plus },
    { to: "/my-posts", label: "My Posts", icon: FileText },
    { to: "/notifications", label: "Notifications", icon: Bell },
    { to: "/archive", label: "Archive", icon: Archive },
  ];

  const adminLinks = [
    { to: "/admin", label: "Dashboard", icon: Home },
    { to: "/admin/lost-reports", label: "Lost Reports", icon: ClipboardList },
    { to: "/admin/found-reports", label: "Found Reports", icon: Search },
  ];

  const links = isAdmin ? adminLinks : studentLinks;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-50 gradient-primary shadow-primary">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-primary-foreground">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link to={isAdmin ? "/admin" : "/dashboard"} className="text-lg font-bold text-primary-foreground tracking-tight">
              🔍 Campus Lost & Found
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {!isAdmin && (
              <Link to="/notifications" className="relative text-primary-foreground hover:opacity-80 transition-opacity">
                <Bell size={22} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground animate-pulse-glow">
                    {unreadCount}
                  </span>
                )}
              </Link>
            )}
            <div className="hidden sm:flex items-center gap-2 text-primary-foreground/80 text-sm">
              <span>{user.name}</span>
              <span className="rounded-full bg-primary-foreground/20 px-2 py-0.5 text-xs font-semibold uppercase">
                {user.role}
              </span>
            </div>
            <button onClick={handleLogout} className="text-primary-foreground hover:opacity-80 transition-opacity" title="Logout">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar desktop */}
        <aside className="hidden md:flex w-60 flex-col border-r border-border bg-card min-h-[calc(100vh-4rem)] p-4 gap-1">
          {links.map(l => {
            const active = location.pathname === l.to;
            return (
              <Link key={l.to} to={l.to}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  active ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}>
                <l.icon size={18} />
                {l.label}
                {l.label === "Notifications" && unreadCount > 0 && (
                  <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {unreadCount}
                  </span>
                )}
              </Link>
            );
          })}
        </aside>

        {/* Mobile sidebar */}
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-40 bg-foreground/50" onClick={() => setMobileOpen(false)}>
            <aside className="w-64 bg-card h-full p-4 flex flex-col gap-1 animate-slide-in" onClick={e => e.stopPropagation()}>
              <div className="mb-4 text-sm font-semibold text-muted-foreground px-3">{user.name} • {user.role}</div>
              {links.map(l => {
                const active = location.pathname === l.to;
                return (
                  <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                      active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted"
                    }`}>
                    <l.icon size={18} />
                    {l.label}
                  </Link>
                );
              })}
            </aside>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 p-4 md:p-8 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
