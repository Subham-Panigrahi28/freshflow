import React, { createContext, useContext, useState, ReactNode } from "react";
import { Transfer, Action, initialTransfers, initialActions } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";

interface AppDataContextType {
  transfers: Transfer[];
  actions: Action[];
  approveTransfer: (id: string) => void;
  ignoreTransfer: (id: string) => void;
  completeAction: (id: string) => void;
  approvedSavings: number;
}

const AppDataContext = createContext<AppDataContextType | null>(null);

export const useAppData = () => {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be inside AppDataProvider");
  return ctx;
};

export const AppDataProvider = ({ children }: { children: ReactNode }) => {
  const [transfers, setTransfers] = useState<Transfer[]>(initialTransfers);
  const [actions, setActions] = useState<Action[]>(initialActions);

  const approveTransfer = (id: string) => {
    const t = transfers.find((tr) => tr.id === id);
    setTransfers((prev) => prev.map((tr) => (tr.id === id ? { ...tr, status: "approved" as const } : tr)));
    if (t) {
      toast({
        title: "Transfer Approved",
        description: `${t.product} — estimated ₹${t.estimatedSavings.toLocaleString("en-IN")} loss avoided.`,
      });
    }
  };

  const ignoreTransfer = (id: string) => {
    setTransfers((prev) => prev.map((tr) => (tr.id === id ? { ...tr, status: "ignored" as const } : tr)));
    toast({ title: "Transfer Ignored", description: "You can revisit this recommendation later." });
  };

  const completeAction = (id: string) => {
    const a = actions.find((ac) => ac.id === id);
    setActions((prev) => prev.map((ac) => (ac.id === id ? { ...ac, status: "done" as const } : ac)));
    if (a) {
      toast({
        title: "Action Completed",
        description: `${a.product} at ${a.store} — marked as done.`,
      });
    }
  };

  const approvedSavings = transfers
    .filter((t) => t.status === "approved")
    .reduce((sum, t) => sum + t.estimatedSavings, 0);

  return (
    <AppDataContext.Provider value={{ transfers, actions, approveTransfer, ignoreTransfer, completeAction, approvedSavings }}>
      {children}
    </AppDataContext.Provider>
  );
};
