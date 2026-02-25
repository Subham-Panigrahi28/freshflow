import { useEffect } from "react";
import { products } from "@/data/mockData";
import { useNavigate } from "react-router-dom";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { Clock, PackageX } from "lucide-react";
import EmptyState from "@/components/EmptyState";

const sorted = [...products].sort((a, b) => a.daysRemaining - b.daysRemaining);

const getRiskReason = (p: typeof products[0]) => {
  if (p.daysRemaining <= 3) return `Expires very soon · ${p.quantity} units unsold`;
  if (p.daysRemaining <= 7) return `${p.daysRemaining} days left · moderate sales velocity`;
  if (p.daysRemaining <= 14) return `Approaching expiry window · monitor closely`;
  return "Within safe shelf-life range";
};

const ExpiryRisk = () => {
  const navigate = useNavigate();
  const { markStep } = useOnboarding();

  useEffect(() => {
    markStep("reviewedRisk");
  }, []);

  if (sorted.length === 0) {
    return (
      <div className="animate-fade-in space-y-8">
        <div>
          <h1 className="page-header">Expiry Risk</h1>
          <p className="page-subheader">Products ranked by proximity to expiry across all stores</p>
        </div>
        <EmptyState
          icon={PackageX}
          title="No expiry risks detected"
          description="Upload inventory data to start detecting products nearing expiry across your stores."
          actionLabel="Go to Settings"
          onAction={() => navigate("/dashboard/settings")}
        />
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="page-header">Expiry Risk</h1>
          <p className="page-subheader">Products ranked by proximity to expiry across all stores</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          <span>Last updated: Today, {new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Store</th>
                <th className="text-right">Quantity</th>
                <th className="text-right">Days Remaining</th>
                <th>Risk</th>
                <th>Reason</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((p) => (
                <tr
                  key={p.id}
                  className="cursor-pointer"
                  onClick={() => {
                    if (p.riskLevel === "High") navigate("/dashboard/transfers");
                  }}
                >
                  <td>
                    <div>
                      <p className="font-medium text-card-foreground">{p.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{p.category}</p>
                    </div>
                  </td>
                  <td className="text-card-foreground">{p.storeName}</td>
                  <td className="text-right text-card-foreground">{p.quantity}</td>
                  <td className="text-right">
                    <span className={`font-semibold ${p.daysRemaining <= 5 ? "text-destructive" : p.daysRemaining <= 10 ? "text-warning" : "text-success"}`}>
                      {p.daysRemaining} days
                    </span>
                  </td>
                  <td>
                    <span className={p.riskLevel === "High" ? "risk-badge-red" : p.riskLevel === "Medium" ? "risk-badge-amber" : "risk-badge-green"}>
                      {p.riskLevel}
                    </span>
                  </td>
                  <td className="text-xs text-muted-foreground max-w-[200px]">{getRiskReason(p)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExpiryRisk;
