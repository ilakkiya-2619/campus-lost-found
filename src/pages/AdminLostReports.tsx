import React from "react";
import { useApp } from "@/context/AppContext";
import AppLayout from "@/components/AppLayout";
import StatusBadge from "@/components/StatusBadge";
import { CheckCircle, MapPin } from "lucide-react";
import { toast } from "sonner";

const AdminLostReports: React.FC = () => {
  const { lostPosts, markAsReturned } = useApp();
  const reports = lostPosts.filter(p => p.status !== "Archived");

  const handleReturn = (id: string, name: string) => {
    markAsReturned(id);
    toast.success(`"${name}" marked as returned!`);
  };

  return (
    <AppLayout>
      <div className="max-w-5xl">
        <h2 className="mb-6 text-2xl font-bold text-foreground">Lost Reports</h2>
        {reports.length === 0 ? (
          <p className="text-muted-foreground">No lost reports.</p>
        ) : (
          <div className="space-y-4">
            {reports.map(p => (
              <div key={p.id} className="flex flex-col sm:flex-row gap-4 rounded-xl border border-border bg-card p-4 shadow-card transition-all duration-200 hover:shadow-card-hover">
                <img src={p.imageUrl} alt={p.itemName} className="h-28 w-28 shrink-0 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{p.itemName}</h3>
                      <p className="text-sm text-muted-foreground">by {p.userName}</p>
                    </div>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{p.description}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin size={12} /> {p.location}
                  </div>
                </div>
                <div className="flex items-center shrink-0">
                  {p.status === "Match Found" && (
                    <button onClick={() => handleReturn(p.id, p.itemName)}
                      className="inline-flex items-center gap-2 rounded-lg bg-status-match px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 active:scale-[0.98]">
                      <CheckCircle size={16} /> Mark as Returned
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default AdminLostReports;
