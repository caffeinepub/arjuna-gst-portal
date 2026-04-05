import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  Clock,
  Info,
  MessageSquare,
} from "lucide-react";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import {
  Notification,
  useNotificationStore,
} from "../stores/notificationStore";

const icons: Record<string, React.ReactNode> = {
  info: <Info size={16} className="text-blue-500" />,
  warning: <AlertTriangle size={16} className="text-orange-500" />,
  deadline: <Clock size={16} className="text-red-500" />,
  notice: <MessageSquare size={16} className="text-purple-500" />,
};

const bgColors: Record<string, string> = {
  info: "border-l-4 border-blue-400 bg-blue-50",
  warning: "border-l-4 border-orange-400 bg-orange-50",
  deadline: "border-l-4 border-red-400 bg-red-50",
  notice: "border-l-4 border-purple-400 bg-purple-50",
};

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead } = useNotificationStore();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Notifications"
        subtitle="Stay updated with filing reminders, notices, and system alerts"
        icon={<Bell size={20} />}
        action={
          unread > 0 ? (
            <Button
              onClick={markAllAsRead}
              variant="outline"
              className="text-xs border-gov-border"
              data-ocid="notifications.mark_all_read_button"
            >
              <CheckCheck size={14} className="mr-1" /> Mark All as Read
            </Button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SectionCard title={`All Notifications (${unread} unread)`}>
            <div className="space-y-3">
              {notifications.length === 0 ? (
                <div
                  className="text-center py-8"
                  data-ocid="notifications.empty_state"
                >
                  <Bell size={32} className="text-gov-muted mx-auto mb-2" />
                  <p className="text-gov-muted text-sm">No notifications</p>
                </div>
              ) : (
                notifications.map((n, idx) => (
                  <div
                    key={n.id}
                    className={`rounded p-3 transition-all ${bgColors[n.type]} ${!n.read ? "shadow-xs" : "opacity-75"}`}
                    data-ocid={`notifications.item.${idx + 1}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        {icons[n.type]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`text-sm font-medium text-gov-navy ${!n.read ? "font-bold" : ""}`}
                          >
                            {n.title}
                            {!n.read && (
                              <span className="ml-2 w-2 h-2 bg-blue-600 rounded-full inline-block" />
                            )}
                          </p>
                          <span className="text-xs text-gov-muted flex-shrink-0">
                            {n.date}
                          </span>
                        </div>
                        <p className="text-xs text-gov-text mt-1">
                          {n.message}
                        </p>
                      </div>
                      {!n.read && (
                        <button
                          type="button"
                          onClick={() => markAsRead(n.id)}
                          className="text-xs text-gov-accent hover:underline flex-shrink-0"
                          data-ocid={`notifications.mark_read_button.${idx + 1}`}
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-4">
          <SectionCard title="Notification Types">
            <div className="space-y-2">
              {[
                {
                  type: "deadline",
                  label: "Deadline Alerts",
                  count: notifications.filter((n) => n.type === "deadline")
                    .length,
                  color: "text-red-600 bg-red-50",
                },
                {
                  type: "notice",
                  label: "Notices",
                  count: notifications.filter((n) => n.type === "notice")
                    .length,
                  color: "text-purple-600 bg-purple-50",
                },
                {
                  type: "warning",
                  label: "Warnings",
                  count: notifications.filter((n) => n.type === "warning")
                    .length,
                  color: "text-orange-600 bg-orange-50",
                },
                {
                  type: "info",
                  label: "Information",
                  count: notifications.filter((n) => n.type === "info").length,
                  color: "text-blue-600 bg-blue-50",
                },
              ].map((t) => (
                <div
                  key={t.type}
                  className={`flex justify-between items-center p-2 rounded text-xs font-medium ${t.color}`}
                >
                  <span>{t.label}</span>
                  <span className="font-bold">{t.count}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
