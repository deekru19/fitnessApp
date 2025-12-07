import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle, Loader2, Clock } from "lucide-react";

type SyncStatus = "synced" | "syncing" | "error" | "pending";

interface UserStatusBadgeProps {
  status: SyncStatus;
}

export default function UserStatusBadge({ status }: UserStatusBadgeProps) {
  const variants: Record<SyncStatus, { icon: React.ReactNode; label: string; className: string }> = {
    synced: {
      icon: <CheckCircle2 className="w-3 h-3" />,
      label: "Synced",
      className: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    },
    syncing: {
      icon: <Loader2 className="w-3 h-3 animate-spin" />,
      label: "Syncing",
      className: "bg-primary/10 text-primary border-primary/20",
    },
    error: {
      icon: <AlertCircle className="w-3 h-3" />,
      label: "Sync Error",
      className: "bg-destructive/10 text-destructive border-destructive/20",
    },
    pending: {
      icon: <Clock className="w-3 h-3" />,
      label: "Pending",
      className: "bg-muted text-muted-foreground border-muted",
    },
  };

  const config = variants[status];

  return (
    <Badge 
      variant="outline" 
      className={`gap-1 ${config.className}`}
      data-testid={`badge-status-${status}`}
    >
      {config.icon}
      <span>{config.label}</span>
    </Badge>
  );
}
