import { useAppData } from "@/contexts/AppDataContext";
import { Button } from "@/components/ui/button";
import { Tag, TrendingUp, PackageX, Check } from "lucide-react";

const typeConfig = {
  discount: { label: "Apply Discount", icon: Tag, color: "text-warning" },
  prioritize: { label: "Prioritize Selling", icon: TrendingUp, color: "text-primary" },
  avoid_reorder: { label: "Avoid Reorder", icon: PackageX, color: "text-destructive" },
};

const Actions = () => {
  const { actions, completeAction } = useAppData();

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="page-header">Actions</h1>
        <p className="page-subheader">Operational recommendations to reduce expiry loss</p>
      </div>

      <div className="space-y-4">
        {actions.map((a) => {
          const cfg = typeConfig[a.type];
          return (
            <div key={a.id} className={`stat-card flex items-start gap-5 ${a.status === "done" ? "opacity-50" : ""}`}>
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${a.status === "done" ? "bg-muted" : "bg-primary/8"}`}>
                <cfg.icon className={`h-[18px] w-[18px] ${a.status === "done" ? "text-muted-foreground" : cfg.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="text-sm font-bold text-card-foreground">{cfg.label}</span>
                  <span className="text-xs text-muted-foreground">• {a.product} • {a.store}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{a.explanation}</p>
              </div>
              <div className="shrink-0 pt-1">
                {a.status === "pending" ? (
                  <Button size="sm" variant="outline" onClick={() => completeAction(a.id)} className="gap-1.5 h-9 rounded-lg">
                    <Check className="h-3.5 w-3.5" /> Done
                  </Button>
                ) : (
                  <span className="text-xs text-primary font-bold">✓ Completed</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Actions;
