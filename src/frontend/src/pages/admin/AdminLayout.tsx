import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useIsAdmin } from "@/hooks/useQueries";
import {
  Link,
  Outlet,
  useNavigate,
  useRouterState,
} from "@tanstack/react-router";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  {
    to: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
    ocid: "admin.dashboard_link",
  },
  {
    to: "/admin/add-event",
    label: "Add Event",
    icon: PlusCircle,
    ocid: "admin.add_event_link",
  },
  {
    to: "/admin/manage-players",
    label: "Manage Players",
    icon: Users,
    ocid: "admin.manage_players_link",
  },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { clear, identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: isAdmin, isLoading } = useIsAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Skeleton className="h-12 w-48" />
      </div>
    );
  }

  if (!isAdmin) {
    navigate({ to: "/login" });
    return null;
  }

  const handleLogout = () => {
    clear();
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-muted">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground flex flex-col transform transition-transform duration-200 md:translate-x-0 md:static md:flex ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-3">
            <Trophy className="h-7 w-7 text-sidebar-primary" />
            <div>
              <div className="font-display font-black text-sidebar-primary text-sm">
                Soccer Strike
              </div>
              <div className="text-sidebar-foreground/60 text-xs">
                Admin Panel
              </div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-ocid={item.ocid}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                currentPath === item.to
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            onClick={handleLogout}
            data-ocid="admin.logout_button"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent gap-2"
          >
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 bg-black/50 z-40 md:hidden cursor-default"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden bg-sidebar text-sidebar-foreground p-4 flex items-center justify-between border-b-2 border-sidebar-primary">
          <div className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-sidebar-primary" />
            <span className="font-display font-bold text-sidebar-primary">
              Admin
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-sidebar-foreground"
          >
            {sidebarOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
