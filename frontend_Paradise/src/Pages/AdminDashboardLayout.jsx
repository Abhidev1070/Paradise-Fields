import { useState } from "react";
import { LayoutDashboard, Building2, Map, MessageSquare, LogOut } from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Projects", icon: Building2 },
  { name: "Plots", icon: Map },
  { name: "Inquiries", icon: MessageSquare },
  { name: "Logout", icon: LogOut }
];

export default function AdminDashboardLayout() {
  const [active, setActive] = useState("Dashboard");

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ===== SIDEBAR ===== */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 text-xl font-bold border-b">Admin Panel</div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.name;

            return (
              <button
                key={item.name}
                onClick={() => setActive(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition
                  ${
                    isActive
                      ? "bg-gray-900 text-white shadow"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
              >
                <Icon size={20} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 p-8">
        <div className="bg-white rounded-2xl shadow p-8">
          <h1 className="text-2xl font-semibold mb-4">{active}</h1>

          {active === "Dashboard" && (
            <p>Welcome to your admin dashboard.</p>
          )}

          {active === "Projects" && (
            <p>Manage your projects here.</p>
          )}

          {active === "Plots" && (
            <p>Manage your plots here.</p>
          )}

          {active === "Inquiries" && (
            <p>View customer inquiries here.</p>
          )}

          {active === "Logout" && (
            <p>Click logout to exit the system.</p>
          )}
        </div>
      </main>
    </div>
  );
}
