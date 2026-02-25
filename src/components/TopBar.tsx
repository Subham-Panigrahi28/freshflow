import { Bell, User, Clock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { stores } from "@/data/mockData";

const TopBar = () => {
  const { user } = useAuth();
  const [selectedStore, setSelectedStore] = useState("all");

  return (
    <header className="h-[3.75rem] border-b bg-card/80 backdrop-blur-sm flex items-center justify-between px-8 shrink-0 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <Select value={selectedStore} onValueChange={setSelectedStore}>
          <SelectTrigger className="w-56 h-9 text-sm rounded-lg border-border/60">
            <SelectValue placeholder="All Stores" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stores</SelectItem>
            {stores.map((s) => (
              <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative h-9 w-9 rounded-lg flex items-center justify-center hover:bg-muted transition-colors">
          <Bell className="h-4 w-4 text-muted-foreground" />
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[10px] flex items-center justify-center font-bold">3</span>
        </button>
        <div className="h-6 w-px bg-border" />
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-4 w-4 text-primary" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold leading-none text-foreground">{user?.name}</p>
            <p className="text-[11px] text-muted-foreground capitalize mt-0.5">{user?.role?.replace("_", " ")}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
