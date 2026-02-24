import { LayoutDashboard, Store, AlertTriangle, ArrowLeftRight, Zap, BarChart3, Settings, Leaf, LogOut } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const navItems = [
  { title: "Overview", url: "/dashboard", icon: LayoutDashboard },
  { title: "Stores", url: "/dashboard/stores", icon: Store },
  { title: "Expiry Risk", url: "/dashboard/expiry-risk", icon: AlertTriangle },
  { title: "Transfers", url: "/dashboard/transfers", icon: ArrowLeftRight },
  { title: "Actions", url: "/dashboard/actions", icon: Zap },
  { title: "Reports", url: "/dashboard/reports", icon: BarChart3 },
  { title: "Settings", url: "/dashboard/settings", icon: Settings },
];

const AppSidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="w-[15rem] min-h-screen bg-sidebar flex flex-col border-r border-sidebar-border shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-5 h-[3.75rem] border-b border-sidebar-border">
        <div className="h-8 w-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
          <Leaf className="h-4 w-4 text-sidebar-primary-foreground" />
        </div>
        <span className="text-base font-bold text-sidebar-accent-foreground tracking-tight">FreshFlow</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-0.5">
        <p className="px-3 mb-3 text-[11px] font-semibold uppercase tracking-widest text-sidebar-muted">Menu</p>
        {navItems.map((item) => (
          <NavLink
            key={item.url}
            to={item.url}
            end={item.url === "/dashboard"}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-150"
            activeClassName="bg-sidebar-accent text-sidebar-primary font-semibold"
          >
            <item.icon className="h-[18px] w-[18px]" />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="px-3 pb-4 border-t border-sidebar-border pt-4">
        <div className="px-3 py-2 mb-1">
          <p className="text-sm font-semibold text-sidebar-accent-foreground truncate">{user?.name}</p>
          <p className="text-[11px] text-sidebar-muted truncate mt-0.5">{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-150 w-full"
        >
          <LogOut className="h-[18px] w-[18px]" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default AppSidebar;
