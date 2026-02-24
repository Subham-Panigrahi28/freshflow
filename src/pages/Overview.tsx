import { stores } from "@/data/mockData";
import { useAppData } from "@/contexts/AppDataContext";
import { AlertTriangle, Store, IndianRupee, Zap } from "lucide-react";

const Overview = () => {
  const { transfers, approvedSavings } = useAppData();

  const totalValueAtRisk = stores.reduce((sum, s) => sum + s.valueAtRisk, 0);
  const totalItemsAtRisk = stores.reduce((sum, s) => sum + s.itemsAtRisk, 0);
  const urgentActions = stores.filter((s) => s.riskLevel === "High").length;
  const pendingTransfers = transfers.filter((t) => t.status === "pending").length;

  const stats = [
    { label: "Stores Monitored", value: stores.length.toString(), icon: Store, accent: "text-primary" },
    { label: "Predicted Expiry Loss", value: `₹${(totalValueAtRisk / 1000).toFixed(1)}K`, icon: IndianRupee, accent: "text-destructive" },
    { label: "Urgent Actions", value: urgentActions.toString(), icon: AlertTriangle, accent: "text-warning", urgent: true },
    { label: "Pending Transfers", value: pendingTransfers.toString(), icon: Zap, accent: "text-primary" },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="page-header">Overview</h1>
        <p className="page-subheader">What needs attention today across your stores</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
        <div className="bg-primary/5 border border-primary/20 rounded-xl px-6 py-4">
          <p className="text-sm text-primary font-semibold">✓ You've saved an estimated ₹{approvedSavings.toLocaleString("en-IN")} through approved transfers today.</p>
        </div>
      )}

      {/* Store risk table */}
      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="card-section-header">
          <h2 className="card-section-title">Store Risk Summary</h2>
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
                <tr key={store.id}>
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
