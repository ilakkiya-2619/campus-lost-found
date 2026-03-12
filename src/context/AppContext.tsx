import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type UserRole = "student" | "admin";
export type PostStatus = "Pending" | "Match Found" | "Returned" | "Closed" | "Archived";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface LostPost {
  id: string;
  userId: string;
  userName: string;
  itemName: string;
  description: string;
  location: string;
  dateLost: string;
  imageUrl: string;
  status: PostStatus;
  createdAt: string;
}

export interface FoundPost {
  id: string;
  description: string;
  location: string;
  imageUrl: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  createdAt: string;
  read: boolean;
}

interface AppContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  lostPosts: LostPost[];
  foundPosts: FoundPost[];
  notifications: Notification[];
  addLostPost: (post: Omit<LostPost, "id" | "userId" | "userName" | "status" | "createdAt">) => void;
  addFoundPost: (post: Omit<FoundPost, "id" | "createdAt">) => void;
  markAsReturned: (postId: string) => void;
  markNotificationRead: (notifId: string) => void;
  unreadCount: number;
}

const AppContext = createContext<AppContextType | null>(null);

// Mock users
const MOCK_USERS: (User & { password: string })[] = [
  { id: "s1", email: "student@campus.edu", password: "student123", name: "Alex Johnson", role: "student" },
  { id: "s2", email: "student2@campus.edu", password: "student123", name: "Sarah Williams", role: "student" },
  { id: "a1", email: "admin@campus.edu", password: "admin123", name: "Admin User", role: "admin" },
];

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

const SAMPLE_LOST: LostPost[] = [
  {
    id: "lp1", userId: "s1", userName: "Alex Johnson", itemName: "MacBook Charger",
    description: "White 67W USB-C MacBook charger with frayed cable end",
    location: "Library - 2nd Floor", dateLost: "2026-03-05",
    imageUrl: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300&h=200&fit=crop",
    status: "Pending", createdAt: "2026-03-05T10:00:00Z",
  },
  {
    id: "lp2", userId: "s2", userName: "Sarah Williams", itemName: "Blue Backpack",
    description: "Navy blue Jansport backpack with keychain attached",
    location: "Cafeteria", dateLost: "2026-03-03",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop",
    status: "Match Found", createdAt: "2026-03-03T14:00:00Z",
  },
  {
    id: "lp3", userId: "s1", userName: "Alex Johnson", itemName: "Student ID Card",
    description: "Campus ID card with lanyard",
    location: "Science Building Room 201", dateLost: "2026-02-01",
    imageUrl: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=300&h=200&fit=crop",
    status: "Returned", createdAt: "2026-02-01T09:00:00Z",
  },
];

const SAMPLE_FOUND: FoundPost[] = [
  {
    id: "fp1", description: "Navy blue Jansport backpack found near cafeteria exit",
    location: "Cafeteria Exit", imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop",
    createdAt: "2026-03-04T08:00:00Z",
  },
];

const SAMPLE_NOTIFICATIONS: Notification[] = [
  { id: "n1", userId: "s2", message: "Match found for your Blue Backpack. Please verify with admin.", createdAt: "2026-03-04T08:30:00Z", read: false },
  { id: "n2", userId: "s1", message: "Your Student ID Card has been returned successfully.", createdAt: "2026-02-05T10:00:00Z", read: true },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("clf_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [lostPosts, setLostPosts] = useState<LostPost[]>(() => {
    const saved = localStorage.getItem("clf_lost");
    return saved ? JSON.parse(saved) : SAMPLE_LOST;
  });

  const [foundPosts, setFoundPosts] = useState<FoundPost[]>(() => {
    const saved = localStorage.getItem("clf_found");
    return saved ? JSON.parse(saved) : SAMPLE_FOUND;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem("clf_notifs");
    return saved ? JSON.parse(saved) : SAMPLE_NOTIFICATIONS;
  });

  useEffect(() => { localStorage.setItem("clf_lost", JSON.stringify(lostPosts)); }, [lostPosts]);
  useEffect(() => { localStorage.setItem("clf_found", JSON.stringify(foundPosts)); }, [foundPosts]);
  useEffect(() => { localStorage.setItem("clf_notifs", JSON.stringify(notifications)); }, [notifications]);

  // Auto-archive posts older than 30 days
  useEffect(() => {
    const now = new Date();
    setLostPosts(prev => prev.map(p => {
      const age = (now.getTime() - new Date(p.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      if (age > 30 && p.status !== "Returned" && p.status !== "Archived") {
        return { ...p, status: "Archived" as PostStatus };
      }
      return p;
    }));
  }, []);

  const login = useCallback((email: string, password: string): boolean => {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem("clf_user", JSON.stringify(userData));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("clf_user");
  }, []);

  const addNotification = useCallback((userId: string, message: string) => {
    const notif: Notification = { id: generateId(), userId, message, createdAt: new Date().toISOString(), read: false };
    setNotifications(prev => [notif, ...prev]);
  }, []);

  const addLostPost = useCallback((post: Omit<LostPost, "id" | "userId" | "userName" | "status" | "createdAt">) => {
    if (!user) return;
    const newPost: LostPost = {
      ...post, id: generateId(), userId: user.id, userName: user.name,
      status: "Pending", createdAt: new Date().toISOString(),
    };
    setLostPosts(prev => [newPost, ...prev]);
    // Notify all students
    MOCK_USERS.filter(u => u.role === "student").forEach(u => {
      addNotification(u.id, `New lost item reported: "${newPost.itemName}" at ${newPost.location}`);
    });
  }, [user, addNotification]);

  const addFoundPost = useCallback((post: Omit<FoundPost, "id" | "createdAt">) => {
    const newFound: FoundPost = { ...post, id: generateId(), createdAt: new Date().toISOString() };
    setFoundPosts(prev => [newFound, ...prev]);

    // AI Match: simple text similarity
    setLostPosts(prev => {
      const updated = [...prev];
      for (const lp of updated) {
        if (lp.status !== "Pending") continue;
        const descMatch = post.description.toLowerCase().split(" ").some(w =>
          w.length > 3 && lp.description.toLowerCase().includes(w)
        );
        const locMatch = post.location.toLowerCase().split(" ").some(w =>
          w.length > 3 && lp.location.toLowerCase().includes(w)
        );
        if (descMatch || locMatch) {
          lp.status = "Match Found";
          addNotification(lp.userId, `Match found for your "${lp.itemName}". Go to admin and verify.`);
        }
      }
      return updated;
    });
  }, [addNotification]);

  const markAsReturned = useCallback((postId: string) => {
    setLostPosts(prev => prev.map(p => {
      if (p.id === postId && p.status === "Match Found") {
        addNotification(p.userId, `Your "${p.itemName}" has been returned successfully.`);
        return { ...p, status: "Returned" as PostStatus };
      }
      return p;
    }));
  }, [addNotification]);

  const markNotificationRead = useCallback((notifId: string) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  }, []);

  const unreadCount = user ? notifications.filter(n => n.userId === user.id && !n.read).length : 0;

  return (
    <AppContext.Provider value={{
      user, login, logout, lostPosts, foundPosts, notifications,
      addLostPost, addFoundPost, markAsReturned, markNotificationRead, unreadCount,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
