import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Building2,
  Map,
  MessageSquare,
  LogOut,
  Image
} from "lucide-react";

import Project from "./Project";
import Plot from "./Plot";
import Inquiry from "./Inquiry";
import ImageUpload from "./Image";

import "./AdminDashboardLayout.css";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Projects", icon: Building2 },
  { name: "Plots", icon: Map },
  { name: "Inquiries", icon: MessageSquare },
  // { name: "Upload Image", icon: Image },
  { name: "Logout", icon: LogOut }
];

export default function AdminDashboardLayout({ setToken }) {
  const [active, setActive] = useState("Dashboard");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must login first!");
      window.location.href = "/"; // redirect to login if no token
    }
  }, []);

  const handleMenuClick = (name) => {
    if (name === "Logout") {
      localStorage.removeItem("token");
      setToken(null);
      alert("You have been logged out!"); // alert message
      return;
    }

    setActive(name);
    alert(`Switched to ${name} section`); // alert when changing tab
  };

  const componentsMap = {
    Dashboard: () => (
      <div>
        <h1>Dashboard</h1>
        <p>Welcome to your admin dashboard.</p>
      </div>
    ),
    Projects: Project,
    Plots: Plot,
    Inquiries: Inquiry,
    "Upload Image": ImageUpload
  };

  const ActiveComponent = componentsMap[active];

  return (
    <div className="dashboard-container">
      {/* ===== SIDEBAR ===== */}
      <aside className="sidebar">
        <div className="sidebar-header">Admin Panel</div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.name;

            return (
              <button
                key={item.name}
                onClick={() => handleMenuClick(item.name)}
                className={`sidebar-button ${isActive ? "active" : ""}`}
              >
                <Icon size={20} style={{ marginRight: "8px" }} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="main-content">
        <div className="main-card">
          <ActiveComponent />
        </div>
      </main>
    </div>
  );
}
