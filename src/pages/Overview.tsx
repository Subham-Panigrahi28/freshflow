import { useEffect } from "react";
import { stores, products } from "@/data/mockData";
import { useAppData } from "@/contexts/AppDataContext";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, Store, IndianRupee, Zap, ArrowRight, Check, Tag, ArrowLeftRight, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import OnboardingProgress from "@/components/OnboardingProgress";

const Overview = () => {
  const { transfers, actions, approveTransfer, completeAction, approvedSavings } = useAppData();
  const { markStep, highlightFirstAction, isNewUser, completedSteps } = useOnboarding();
  const navigate = useNavigate();

  useEffect(() => {
    markStep("viewedDashboard");
  }, []);

  const totalValueAtRisk = stores.reduce((sum, s) => sum + s.valueAtRisk, 0);
  const urgentActions = stores.filter((s) => s.riskLevel === "High").length;
  const pendingTransfers = transfers.filter((t) => t.status === "pending").length;

  const stats = [
    { label: "Stores Monitored", value: stores.length.toString(), icon: Store, accent: "text-primary" },
    { label: "Predicted Expiry Loss", value: `₹${(totalValueAtRisk / 1000).toFixed(1)}K`, icon: IndianRupee, accent: "text-destructive" },
    { label: "Urgent Actions", value: urgentActions.toString(), icon: AlertTriangle, accent: "text-warning", urgent: true },
    { label: "Pending Transfers", value: pendingTransfers.toString(), icon: Zap, accent: "text-primary" },
  ];

  const priorityItems = [
    ...transfers
      .filter((t) => t.status === "pending")
      .map((t) => {
        const product = products.find((p) => p.name === t.product);
        return {
          id: t.id,
          kind: "transfer" as const,
          title: `Transfer ${t.quantity} ${t.product}`,
          subtitle: `${t.sourceStore} → ${t.destinationStore}`,
          reason: product
            ? `${product.daysRemaining} days remaining · ${product.quantity} units in stock`
            : "Stock imbalance detected",
          savings: t.estimatedSavings,
          urgency: product ? product.daysRemaining : 30,
          onAction: () => {
            approveTransfer(t.id);
            markStep("approvedFirstAction");
          },
        };
      }),
    ...actions
      .filter((a) => a.status === "pending")
      .map((a) => {
        const product = products.find((p) => p.name === a.product);
        return {
          id: a.id,
          kind: "action" as const,
          title: `${a.type === "discount" ? "Apply Discount" : a.type === "prioritize" ? "Prioritize Selling" : "Avoid Reorder"} — ${a.product}`,
          subtitle: a.store,
          reason: a.explanation,
          savings: product ? product.quantity * product.mrp * 0.3 : 0,
          urgency: product ? product.daysRemaining : 30,
          onAction: () => {
            completeAction(a.id);
            markStep("approvedFirstAction");
          },
        };
      }),
  ]
    .sort((a, b) => a.urgency - b.urgency)
    .slice(0, 5);

  const handleViewRisk = () => {
    markStep("reviewedRisk");
    navigate("/dashboard/expiry-risk");
  };

  return (
    <div className="animate-fade-in space-y-8">
      {/* Demo data banner */}
      {isNewUser && (
        <div className="bg-accent/50 border border-primary/15 rounded-xl px-5 py-3 flex items-center gap-3">
          <Sparkles className="h-4 w-4 text-primary shrink-0" />
          <p className="text-sm text-accent-foreground">
            <span className="font-semibold">Demo Data</span> — Experience FreshFlow with realistic pharmacy inventory across 6 stores.
          </p>
        </div>
      )}

      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="page-header">Overview</h1>
          <p className="page-subheader">What needs attention today across your stores</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          <span>Last updated: Today, {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
      </div>

      {/* Onboarding progress + stat cards row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {isNewUser && (
          <div className="sm:col-span-2 lg:col-span-4">
            <OnboardingProgress />
          </div>
        )}
        {stats.map((s) => (
          <div
            key={s.label}
            className={`stat-card ${s.urgent ? "ring-1 ring-warning/20 border-warning/30" : ""}`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</span>
              <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${s.urgent ? "bg-warning/10" : "bg-muted/60"}`}>
                <s.icon className={`h-4 w-4 ${s.accent}`} />
              </div>
            </div>
            <p className="text-3xl font-bold text-card-foreground tracking-tight">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Savings banner */}
      {approvedSavings > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-xl px-6 py-4 animate-fade-in">
          <p className="text-sm text-primary font-semibold">✓ You've saved an estimated ₹{approvedSavings.toLocaleString("en-IN")} through approved actions today.</p>
        </div>
      )}

      {/* TODAY'S PRIORITY ACTIONS */}
      {priorityItems.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground tracking-tight">Today's Priority Actions</h2>
              <p className="text-sm text-muted-foreground mt-0.5">Ranked by urgency — act on these first to prevent loss</p>
            </div>
          </div>
          <div className="space-y-3">
            {priorityItems.map((item, idx) => {
              const isHighlighted = idx === 0 && highlightFirstAction;
              return (
                <div
                  key={item.id}
                  className={`stat-card flex items-start gap-5 transition-all duration-500 ${
                    isHighlighted
                      ? "ring-2 ring-primary/30 border-primary/40 shadow-[0_0_20px_-4px_hsl(var(--primary)/0.15)]"
                      : idx === 0
                      ? "ring-1 ring-destructive/20 border-destructive/30"
                      : ""
                  }`}
                >
                  {isHighlighted && (
                    <div className="absolute -top-2.5 left-5 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-0.5 rounded-full">
                      Recommended
                    </div>
                  )}
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isHighlighted ? "bg-primary/10" : idx === 0 ? "bg-destructive/10" : "bg-primary/8"
                  }`}>
                    {item.kind === "transfer" ? (
                      <ArrowLeftRight className={`h-[18px] w-[18px] ${isHighlighted ? "text-primary" : idx === 0 ? "text-destructive" : "text-primary"}`} />
                    ) : (
                      <Tag className={`h-[18px] w-[18px] ${isHighlighted ? "text-primary" : idx === 0 ? "text-destructive" : "text-primary"}`} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-bold text-card-foreground">{item.title}</span>
                      {idx === 0 && !isHighlighted && (
                        <span className="risk-badge-red">Most Urgent</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{item.subtitle}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.reason}</p>
                    {item.savings > 0 && (
                      <p className="text-xs font-semibold text-primary mt-1.5">Estimated loss avoided: ₹{Math.round(item.savings).toLocaleString("en-IN")}</p>
                    )}
                  </div>
                  <div className="shrink-0 flex flex-col gap-2 items-end pt-1">
                    <Button
                      size="sm"
                      onClick={item.onAction}
                      className={`gap-1.5 h-9 rounded-lg ${isHighlighted ? "animate-pulse" : ""}`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      {item.kind === "transfer" ? "Approve" : "Done"}
                    </Button>
                    <button
                      onClick={() => navigate(item.kind === "transfer" ? "/dashboard/transfers" : "/dashboard/actions")}
                      className="text-xs text-primary hover:underline flex items-center gap-1"
                    >
                      View details <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Store risk table */}
      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="card-section-header flex items-center justify-between">
          <h2 className="card-section-title">Store Risk Summary</h2>
          <button
            onClick={handleViewRisk}
            className="text-xs text-primary hover:underline flex items-center gap-1 font-medium"
          >
            View all risks <ArrowRight className="h-3 w-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Store</th>
                <th>Risk Level</th>
                <th className="text-right">Items at Risk</th>
                <th className="text-right">Value at Risk</th>
                <th>Action Needed</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((store) => (
                <tr
                  key={store.id}
                  className="cursor-pointer"
                  onClick={() => navigate("/dashboard/stores")}
                >
                  <td className="font-medium text-card-foreground">{store.name}</td>
                  <td>
                    <span className={store.riskLevel === "High" ? "risk-badge-red" : store.riskLevel === "Medium" ? "risk-badge-amber" : "risk-badge-green"}>
                      {store.riskLevel}
                    </span>
                  </td>
                  <td className="text-right text-card-foreground">{store.itemsAtRisk}</td>
                  <td className="text-right font-medium text-card-foreground">₹{store.valueAtRisk.toLocaleString("en-IN")}</td>
                  <td className="text-muted-foreground">{store.actionNeeded}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Overview;
