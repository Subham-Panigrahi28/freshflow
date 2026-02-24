import { products } from "@/data/mockData";

const sorted = [...products].sort((a, b) => a.daysRemaining - b.daysRemaining);

const ExpiryRisk = () => {
  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="page-header">Expiry Risk</h1>
        <p className="page-subheader">Products ranked by proximity to expiry across all stores</p>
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
                <th>Risk Level</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((p) => (
                <tr key={p.id}>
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
