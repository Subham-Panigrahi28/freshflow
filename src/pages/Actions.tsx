import { useAppData } from "@/contexts/AppDataContext";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Button } from "@/components/ui/button";
import { Tag, TrendingUp, PackageX, Check, Clock, Zap } from "lucide-react";
import EmptyState from "@/components/EmptyState";
import { useNavigate } from "react-router-dom";

const typeConfig = {
  discount: { label: "Apply Discount", icon: Tag, color: "text-warning" },
  prioritize: { label: "Prioritize Selling", icon: TrendingUp, color: "text-primary" },
  avoid_reorder: { label: "Avoid Reorder", icon: PackageX, color: "text-destructive" },
};

const Actions = () => {
  const { actions, completeAction } = useAppData();
  const { markStep } = useOnboarding();
  const navigate = useNavigate();

  const handleComplete = (id: string) => {
    completeAction(id);
    markStep("approvedFirstAction");
  };

  const pending = actions.filter((a) => a.status === "pending");
  const done = actions.filter((a) => a.status === "done");

  if (actions.length === 0) {
    return (
      <div className="animate-fade-in space-y-8">
        <div>
          <h1 className="page-header">Actions</h1>
          <p className="page-subheader">Operational recommendations to reduce expiry loss</p>
        </div>
        <EmptyState
          icon={Zap}
          title="No actions recommended yet"
          description="Upload inventory data to receive AI-powered recommendations for reducing expiry loss."
          actionLabel="Upload Inventory"
          onAction={() => navigate("/dashboard/settings")}
        />
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="page-header">Actions</h1>
          <p className="page-subheader">Operational recommendations to reduce expiry loss</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-medium text-muted-foreground bg-muted/60 px-3 py-1.5 rounded-full">{pending.length} pending · {done.length} completed</span>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            <span>Updated {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
          </div>
        </div>
      </div>

      {pending.length === 0 && done.length > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-xl px-6 py-4 animate-fade-in">
          <p className="text-sm text-primary font-semibold">✓ All action recommendations completed. Outstanding work!</p>
        </div>
      )}

      {pending.length > 0 && (
        <div className="space-y-3">
          {pending.map((a) => {
            const cfg = typeConfig[a.type];
            return (
              <div key={a.id} className="stat-card flex items-start gap-5">
                <div className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 bg-primary/8">
                  <cfg.icon className={`h-[18px] w-[18px] ${cfg.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-sm font-bold text-card-foreground">{cfg.label}</span>
                    <span className="text-xs text-muted-foreground">• {a.product} • {a.store}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a.explanation}</p>
                </div>
                <div className="shrink-0 pt-1">
                  <Button size="sm" variant="outline" onClick={() => handleComplete(a.id)} className="gap-1.5 h-9 rounded-lg">
                    <Check className="h-3.5 w-3.5" /> Done
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {done.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Completed</h3>
          {done.map((a) => {
            const cfg = typeConfig[a.type];
            return (
              <div key={a.id} className="stat-card flex items-start gap-5 opacity-50">
                <div className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 bg-muted">
                  <cfg.icon className="h-[18px] w-[18px] text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-sm font-bold text-card-foreground">{cfg.label}</span>
                    <span className="text-xs text-muted-foreground">• {a.product} • {a.store}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a.explanation}</p>
                </div>
                <div className="shrink-0 pt-1">
                  <span className="text-xs text-primary font-bold">✓ Completed</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Actions;
