import { useState } from "react";
import { stores, products } from "@/data/mockData";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const Stores = () => {
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const selectedStore = stores.find((s) => s.id === selectedStoreId);
  const storeProducts = products.filter((p) => p.storeId === selectedStoreId);

  if (selectedStore) {
    return (
      <div className="animate-fade-in space-y-8">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setSelectedStoreId(null)} className="rounded-lg">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="page-header">{selectedStore.name}</h1>
            <p className="page-subheader">{selectedStore.location}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="stat-card">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Health Score</p>
            <p className="text-3xl font-bold text-card-foreground mb-3">{selectedStore.healthScore}%</p>
            <Progress value={selectedStore.healthScore} className="h-2" />
          </div>
          <div className="stat-card">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Items at Risk</p>
            <p className="text-3xl font-bold text-card-foreground">{selectedStore.itemsAtRisk}</p>
          </div>
          <div className="stat-card">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Value at Risk</p>
            <p className="text-3xl font-bold text-card-foreground">₹{selectedStore.valueAtRisk.toLocaleString("en-IN")}</p>
          </div>
        </div>

        <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
          <div className="card-section-header">
            <h2 className="card-section-title">Products Nearing Expiry</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th className="text-right">Qty</th>
                  <th className="text-right">Days Left</th>
                  <th>Risk</th>
                </tr>
              </thead>
              <tbody>
                {storeProducts.length === 0 && (
                  <tr><td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">No products at risk for this store</td></tr>
                )}
                {storeProducts.map((p) => (
                  <tr key={p.id}>
                    <td className="font-medium text-card-foreground">{p.name}</td>
                    <td className="text-muted-foreground">{p.category}</td>
                    <td className="text-right text-card-foreground">{p.quantity}</td>
                    <td className="text-right text-card-foreground">{p.daysRemaining}</td>
                    <td>
                      <span className={p.riskLevel === "High" ? "risk-badge-red" : p.riskLevel === "Medium" ? "risk-badge-amber" : "risk-badge-green"}>{p.riskLevel}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="page-header">Stores</h1>
        <p className="page-subheader">All branches under monitoring</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stores.map((store) => (
          <button
            key={store.id}
            onClick={() => setSelectedStoreId(store.id)}
            className="stat-card text-left hover:border-primary/40 hover:shadow-md transition-all duration-200 group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">{store.name}</h3>
              <span className={store.riskLevel === "High" ? "risk-badge-red" : store.riskLevel === "Medium" ? "risk-badge-amber" : "risk-badge-green"}>{store.riskLevel}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-4">{store.location}</p>
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="text-muted-foreground">Health: <strong className="text-card-foreground">{store.healthScore}%</strong></span>
              <span className="text-muted-foreground">At Risk: <strong className="text-card-foreground">₹{(store.valueAtRisk / 1000).toFixed(1)}K</strong></span>
            </div>
            <Progress value={store.healthScore} className="h-1.5" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Stores;
