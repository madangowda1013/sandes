import React from "react";
import { Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardCheck,
  FlaskConical,
  History,
  User,
} from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";
import { useApp } from "../../context/AppContext";

export default function OfficerShell() {
  const { assignedSamples, currentUser } = useApp();
  const pendingSamples = assignedSamples.filter((s) => s.status !== "Completed").length;

  const navItems = [
    { label: "Overview", to: "/officer", icon: LayoutDashboard, exact: true },
    {
      label: "Assigned Samples",
      to: "/officer/assigned",
      icon: ClipboardCheck,
      badge: pendingSamples,
    },
    { label: "Add Test Results", to: "/officer/add-test", icon: FlaskConical },
    { label: "Testing History", to: "/officer/history", icon: History },
    { label: "Profile", to: "/officer/profile", icon: User },
  ];

  return (
    <DashboardLayout
      title="Water Testing Officer Lab"
      subtitle={`${currentUser?.name || "Lab Officer"} • ${currentUser?.specialization || "Water Quality Testing"}`}
      navItems={navItems}
    >
      <Outlet />
    </DashboardLayout>
  );
}
