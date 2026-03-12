import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Package, FileText, Plus } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const StudentDashboard: React.FC = () => {
  const { user, lostPosts } = useApp();

  const totalLost = lostPosts.length;

  const myActive = lostPosts.filter(
    (p) =>
      p.userId === user?.id &&
      p.status !== "Archived" &&
      p.status !== "Closed"
  ).length;

  const stats = [
    {
      label: "Total Lost Items",
      value: totalLost,
      icon: Package,
      color: "bg-primary/10 text-primary",
      link: "/all-lost-items",
    },
    {
      label: "My Active Posts",
      value: myActive,
      icon: FileText,
      color: "bg-status-match/10 text-status-match",
      link: "/my-posts",
    },
  ];

  return (
    <AppLayout>
      <div className="max-w-4xl">
        <h2 className="mb-6 text-2xl font-bold text-foreground">
          Welcome back, {user?.name} 👋
        </h2>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 mb-8">
          {stats.map((s) => (
            <Link
              key={s.label}
              to={s.link}
              className="rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.color}`}
                >
                  <s.icon size={24} />
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="text-3xl font-bold text-foreground">
                    {s.value}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Link
            to="/report"
            className="inline-flex items-center gap-2 rounded-xl gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-primary transition-all hover:opacity-90 active:scale-[0.98]"
          >
            <Plus size={18} />
            Report Lost Item
          </Link>

          <Link
            to="/report-found"
            className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow transition-all hover:opacity-90 active:scale-[0.98]"
          >
            <Plus size={18} />
            Report Found Item
          </Link>
        </div>
      </div>
    </AppLayout>
  );
};

export default StudentDashboard;