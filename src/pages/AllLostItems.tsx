import React from "react";
import { useApp } from "@/context/AppContext";
import AppLayout from "@/components/AppLayout";
import StatusBadge from "@/components/StatusBadge";
import { MapPin, Calendar, User } from "lucide-react";

const AllLostItems: React.FC = () => {
  const { lostPosts } = useApp();
  const activePosts = lostPosts.filter(p => p.status !== "Archived");

  return (
    <AppLayout>
      <div className="max-w-4xl">
        <h2 className="mb-6 text-2xl font-bold text-foreground">All Lost Items</h2>
        {activePosts.length === 0 ? (
          <p className="text-muted-foreground">No lost items reported yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {activePosts.map(p => (
              <div key={p.id} className="group rounded-xl border border-border bg-card shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 overflow-hidden">
                <img src={p.imageUrl} alt={p.itemName} className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-foreground">{p.itemName}</h3>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                    <span className="flex items-center gap-1"><User size={12} /> {p.userName}</span>
                    <span className="flex items-center gap-1"><MapPin size={12} /> {p.location}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {p.dateLost}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default AllLostItems;
