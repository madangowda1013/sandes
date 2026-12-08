import React from "react";
import { Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  FlaskConical,
  Bell,
  User,
  QrCode,
} from "lucide-react";
import DashboardLayout from "../../components/DashboardLayout";
import { useApp } from "../../context/AppContext";

export default function CitizenShell() {
  const { notifications, currentUser } = useApp();
  const unreadCount = notifications.filter(
    (n) => (n.role === "citizen" || n.userId === currentUser?.id) && !n.read
  ).length;

  const navItems = [
    { label: "Overview", to: "/citizen", icon: LayoutDashboard, exact: true },
    { label: "Report Water Issue", to: "/citizen/report", icon: PlusCircle },
    { label: "My Complaints", to: "/citizen/complaints", icon: ClipboardList },
    { label: "Water Quality Reports", to: "/citizen/water-quality", icon: FlaskConical },
    { label: "QR Tap Codes", to: "/qr-reporting", icon: QrCode },
    { label: "Notifications", to: "/citizen/notifications", icon: Bell, badge: unreadCount },
    { label: "Profile", to: "/citizen/profile", icon: User },
  ];

  return (
    <DashboardLayout
      title="Citizen Water Portal"
      subtitle={`Welcome, ${currentUser?.name || "Resident"} • ${currentUser?.village || "Sundarpur"} (${currentUser?.ward || "Ward 4"})`}
      navItems={navItems}
    >
      <Outlet />
    </DashboardLayout>
  );
}
