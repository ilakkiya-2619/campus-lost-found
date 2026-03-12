import React from "react";
import { useApp } from "@/context/AppContext";
import AppLayout from "@/components/AppLayout";
import { MapPin, Calendar } from "lucide-react";

const AdminFoundReports: React.FC = () => {
  const { foundPosts } = useApp();

  return (
    <AppLayout>
      <div className="max-w-4xl">
        <h2 className="mb-6 text-2xl font-bold text-foreground">Found Reports</h2>
        {foundPosts.length === 0 ? (
          <p className="text-muted-foreground">No found items reported yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {foundPosts.map(p => (
              <div key={p.id} className="group rounded-xl border border-border bg-card shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 overflow-hidden">
                <img src={p.imageUrl} alt="Found item" className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="p-4 space-y-2">
                  <p className="text-sm text-foreground">{p.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin size={12} /> {p.location}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(p.createdAt).toLocaleDateString()}</span>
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

export default AdminFoundReports;
