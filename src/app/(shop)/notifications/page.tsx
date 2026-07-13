"use client";

import { NotificationCard } from "@/components/notifications/NotificationCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { useNotifications } from "@/context/NotificationsContext";
import { BellOff } from "lucide-react";

/**
 * Client component (not a static Server Component) because mark-as-read
 * and delete are real, stateful actions — driven by NotificationsContext
 * rather than rendering the static data/notifications.ts feed directly.
 */
export default function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } =
    useNotifications();

  return (
    <main>
      <Container className="py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-ink sm:text-2xl">Notifications</h1>
          {unreadCount > 0 && (
            <Button variant="ghost" size="md" onClick={markAllAsRead}>
              Mark all as read
            </Button>
          )}
        </div>

        {notifications.length === 0 ? (
          <EmptyState
            icon={BellOff}
            title="No notifications yet"
            description="Order updates will show up here as they happen."
            className="py-20"
          />
        ) : (
          <div className="mt-6 flex flex-col gap-3">
            {notifications.map((n) => (
              <NotificationCard
                key={n.id}
                notification={n}
                onMarkAsRead={markAsRead}
                onDelete={deleteNotification}
              />
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}
