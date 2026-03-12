import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import AppLayout from "@/components/AppLayout";
import { ClipboardList, Search, Package, CheckCircle } from "lucide-react";

const AdminDashboard: React.FC = () => {
  const { lostPosts, foundPosts } = useApp();

  const pending = lostPosts.filter(p => p.status === "Pending").length;
  const matched = lostPosts.filter(p => p.status === "Match Found").length;
  const returned = lostPosts.filter(p => p.status === "Returned").length;

  const stats = [
    { label: "Total Lost Reports", value: lostPosts.length, icon: Package, color: "bg-primary/10 text-primary" },
    { label: "Pending", value: pending, icon: ClipboardList, color: "bg-status-pending/10 text-status-pending" },
    { label: "Match Found", value: matched, icon: Search, color: "bg-status-match/10 text-status-match" },
    { label: "Returned", value: returned, icon: CheckCircle, color: "bg-status-returned/10 text-status-returned" },
  ];

  return (
    <AppLayout>
      <div className="max-w-5xl">
        <h2 className="mb-6 text-2xl font-bold text-foreground">Admin Dashboard</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-5 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5">
              <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${s.color}`}>
                <s.icon size={20} />
              </div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link to="/admin/lost-reports"
            className="inline-flex items-center gap-2 rounded-lg gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-primary transition hover:opacity-90">
            <ClipboardList size={16} /> View Lost Reports
          </Link>
          <Link to="/admin/found-reports"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-card transition hover:bg-muted">
            <Search size={16} /> View Found Reports
          </Link>
        </div>
      </div>
    </AppLayout>
  );
};

export default AdminDashboard;
