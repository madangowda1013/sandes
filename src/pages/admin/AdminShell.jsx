import React from "react";
import { Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  SlidersHorizontal,
  MapPin,
  FlaskConical,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";
import { useApp } from "../../context/AppContext";

export default function AdminShell() {
  const { complaints, currentUser } = useApp();
  const pendingCount = complaints.filter((c) => c.status === "Pending").length;

  const navItems = [
    { label: "Overview", to: "/admin", icon: LayoutDashboard, exact: true },
    { label: "All Complaints", to: "/admin/complaints", icon: FileText },
    {
      label: "Manage Complaints",
      to: "/admin/manage",
      icon: SlidersHorizontal,
      badge: pendingCount,
    },
    { label: "Manage Villages", to: "/admin/villages", icon: MapPin },
    { label: "Water Quality Reports", to: "/admin/water-quality", icon: FlaskConical },
    { label: "Testing Officers", to: "/admin/officers", icon: Users },
    { label: "Analytics", to: "/admin/analytics", icon: BarChart3 },
    { label: "Settings", to: "/admin/settings", icon: Settings },
  ];

  return (
    <DashboardLayout
      title="Panchayat Administration Center"
      subtitle={`Logged in as ${currentUser?.name || "Admin"} • Block Water Governance`}
      navItems={navItems}
    >
      <Outlet />
    </DashboardLayout>
  );
}
