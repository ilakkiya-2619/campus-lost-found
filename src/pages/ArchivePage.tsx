import React from "react";
import { useApp } from "@/context/AppContext";
import AppLayout from "@/components/AppLayout";
import StatusBadge from "@/components/StatusBadge";
import { MapPin, Calendar } from "lucide-react";

const ArchivePage: React.FC = () => {
  const { user, lostPosts } = useApp();
  const archived = lostPosts.filter(p => p.userId === user?.id && p.status === "Archived");

  return (
    <AppLayout>
      <div className="max-w-4xl">
        <h2 className="mb-6 text-2xl font-bold text-foreground">Archive</h2>
        <p className="mb-4 text-sm text-muted-foreground">Posts older than 30 days are automatically archived.</p>
        {archived.length === 0 ? (
          <p className="text-muted-foreground">No archived posts.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {archived.map(p => (
              <div key={p.id} className="rounded-xl border border-border bg-card p-4 shadow-card opacity-75">
                <img src={p.imageUrl} alt={p.itemName} className="mb-3 h-32 w-full rounded-lg object-cover" />
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-foreground">{p.itemName}</h3>
                  <StatusBadge status={p.status} />
                </div>
                <p className="text-sm text-muted-foreground mb-2">{p.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin size={12} /> {p.location}</span>
                  <span className="flex items-center gap-1"><Calendar size={12} /> {p.dateLost}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default ArchivePage;
