import { stores } from "@/data/mockData";
import { useAppData } from "@/contexts/AppDataContext";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Reports = () => {
  const { approvedSavings } = useAppData();

  const totalValueAtRisk = stores.reduce((sum, s) => sum + s.valueAtRisk, 0);
  const lossAvoided = approvedSavings;
  const potentialSavings = totalValueAtRisk - lossAvoided;

  const chartData = stores.map((s) => ({
    name: s.name.replace("MedPlus - ", ""),
    valueAtRisk: s.valueAtRisk,
    healthScore: s.healthScore,
  }));

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="page-header">Reports</h1>
        <p className="page-subheader">Analytics and performance summary</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="stat-card">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Total Expiry Risk</p>
          <p className="text-3xl font-bold text-destructive tracking-tight">₹{totalValueAtRisk.toLocaleString("en-IN")}</p>
        </div>
        <div className="stat-card">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Loss Avoided</p>
          <p className="text-3xl font-bold text-primary tracking-tight">₹{lossAvoided.toLocaleString("en-IN")}</p>
        </div>
        <div className="stat-card">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Remaining Risk</p>
          <p className="text-3xl font-bold text-warning tracking-tight">₹{potentialSavings.toLocaleString("en-IN")}</p>
        </div>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="card-section-header">
          <h2 className="card-section-title">Value at Risk by Store</h2>
        </div>
        <div className="p-6">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
                <Tooltip formatter={(value: number) => [`₹${value.toLocaleString("en-IN")}`, "Value at Risk"]} />
                <Bar dataKey="valueAtRisk" fill="hsl(174, 62%, 32%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="card-section-header">
          <h2 className="card-section-title">Store Health Comparison</h2>
        </div>
        <div className="p-6">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} width={100} />
                <Tooltip formatter={(value: number) => [`${value}%`, "Health Score"]} />
                <Bar dataKey="healthScore" fill="hsl(142, 71%, 35%)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
