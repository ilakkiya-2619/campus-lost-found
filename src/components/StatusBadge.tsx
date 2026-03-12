import React from "react";
import { PostStatus } from "@/context/AppContext";

const statusConfig: Record<PostStatus, { emoji: string; className: string }> = {
  Pending: { emoji: "🟡", className: "bg-status-pending/15 text-status-pending border-status-pending/30" },
  "Match Found": { emoji: "🟢", className: "bg-status-match/15 text-status-match border-status-match/30" },
  Returned: { emoji: "🔵", className: "bg-status-returned/15 text-status-returned border-status-returned/30" },
  Closed: { emoji: "⚫", className: "bg-status-closed/15 text-status-closed border-status-closed/30" },
  Archived: { emoji: "🟣", className: "bg-status-archived/15 text-status-archived border-status-archived/30" },
};

const StatusBadge: React.FC<{ status: PostStatus }> = ({ status }) => {
  const config = statusConfig[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${config.className}`}>
      {config.emoji} {status}
    </span>
  );
};

export default StatusBadge;
