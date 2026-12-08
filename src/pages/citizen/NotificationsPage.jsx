import React from "react";
import { Bell, CheckCheck } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function NotificationsPage() {
  const { notifications, currentUser, markNotificationRead, markAllNotificationsRead } =
    useApp();

  const roleNotifications = notifications.filter(
    (n) => n.role === currentUser?.role || n.userId === currentUser?.id
  );

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E6F7F9] text-[#00A6B2] flex items-center justify-center">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-[#12304A]">
              Notifications Center
            </h2>
            <p className="text-xs text-slate-500">
              Live alerts when complaint statuses or water test reports update.
            </p>
          </div>
        </div>

        <button
          onClick={() => markAllNotificationsRead(currentUser?.role)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-[#12304A]"
        >
          <CheckCheck className="w-4 h-4 text-[#00A6B2]" />
          Mark all read
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card divide-y divide-slate-100">
        {roleNotifications.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-500">
            No notifications right now.
          </p>
        ) : (
          roleNotifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`p-5 cursor-pointer hover:bg-slate-50 transition-colors flex items-start justify-between gap-4 ${
                !n.read ? "bg-[#E6F7F9]/35" : ""
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[#00A6B2]" />}
                  <h3 className="font-display font-bold text-sm text-[#12304A]">
                    {n.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 mt-1">{n.message}</p>
                <p className="text-xs text-slate-400 mt-1.5">{n.createdAt}</p>
              </div>
              {!n.read && (
                <span className="text-[11px] font-semibold text-[#00A6B2] shrink-0">
                  Unread
                </span>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
