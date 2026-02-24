import { useAppData } from "@/contexts/AppDataContext";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, X } from "lucide-react";

const Transfers = () => {
  const { transfers, approveTransfer, ignoreTransfer, approvedSavings } = useAppData();

  return (
    <div className="animate-fade-in space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="page-header">Transfers</h1>
          <p className="page-subheader">Recommended stock transfers between stores</p>
        </div>
        {approvedSavings > 0 && (
          <div className="bg-primary/5 border border-primary/20 rounded-xl px-5 py-2.5">
            <p className="text-sm text-primary font-semibold">Savings from approved: ₹{approvedSavings.toLocaleString("en-IN")}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {transfers.map((t) => (
          <div key={t.id} className={`stat-card ${t.status === "approved" ? "ring-1 ring-primary/20 border-primary/30" : t.status === "ignored" ? "opacity-50" : ""}`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 bg-muted/40 rounded-lg px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">From</p>
                <p className="text-sm font-semibold text-card-foreground">{t.sourceStore}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
              <div className="flex-1 bg-muted/40 rounded-lg px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">To</p>
                <p className="text-sm font-semibold text-card-foreground">{t.destinationStore}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mb-5 text-sm">
              <span className="text-muted-foreground">{t.product} × {t.quantity}</span>
              <span className="font-bold text-primary">Save ₹{t.estimatedSavings.toLocaleString("en-IN")}</span>
            </div>
            {t.status === "pending" ? (
              <div className="flex gap-3">
                <Button size="sm" onClick={() => approveTransfer(t.id)} className="flex-1 gap-1.5 h-9 rounded-lg">
                  <Check className="h-3.5 w-3.5" /> Approve
                </Button>
                <Button size="sm" variant="outline" onClick={() => ignoreTransfer(t.id)} className="flex-1 gap-1.5 h-9 rounded-lg">
                  <X className="h-3.5 w-3.5" /> Ignore
                </Button>
              </div>
            ) : (
              <p className={`text-sm font-semibold ${t.status === "approved" ? "text-primary" : "text-muted-foreground"}`}>
                {t.status === "approved" ? "✓ Approved" : "✗ Ignored"}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transfers;
