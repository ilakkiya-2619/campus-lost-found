import React from "react";
import { useApp } from "@/context/AppContext";
import AppLayout from "@/components/AppLayout";
import { Bell, Check } from "lucide-react";

const NotificationsPage: React.FC = () => {
  const { user, notifications, markNotificationRead } = useApp();
  const myNotifs = notifications.filter(n => n.userId === user?.id).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <AppLayout>
      <div className="max-w-2xl">
        <h2 className="mb-6 text-2xl font-bold text-foreground">Notifications</h2>
        {myNotifs.length === 0 ? (
          <p className="text-muted-foreground">No notifications yet.</p>
        ) : (
          <div className="space-y-3">
            {myNotifs.map(n => (
              <div key={n.id}
                className={`flex items-start gap-3 rounded-xl border p-4 transition-all duration-200 ${
                  n.read ? "border-border bg-card" : "border-primary/20 bg-accent shadow-sm"
                }`}>
                <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  n.read ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary"
                }`}>
                  <Bell size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${n.read ? "text-muted-foreground" : "text-foreground font-medium"}`}>{n.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {new Date(n.createdAt).toLocaleDateString()} {new Date(n.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                {!n.read && (
                  <button onClick={() => markNotificationRead(n.id)}
                    className="shrink-0 rounded-lg bg-primary/10 p-1.5 text-primary transition hover:bg-primary/20" title="Mark as read">
                    <Check size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default NotificationsPage;
