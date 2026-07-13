"use client";

import { cn } from "@/lib/utils";
import type { NotificationItem } from "@/data/notifications";
import { Check, Trash2 } from "lucide-react";
import Link from "next/link";

function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.round(diffMs / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

interface NotificationCardProps {
  notification: NotificationItem;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NotificationCard({ notification, onMarkAsRead, onDelete }: NotificationCardProps) {
  const Icon = notification.icon;

  const inner = (
    <div
      className={cn(
        "flex gap-3.5 rounded-2xl border p-4 transition-colors",
        notification.read ? "border-border" : "border-brand-200 bg-brand-50/40",
      )}
    >
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
          notification.read ? "bg-border/60 text-ink-muted" : "bg-brand-600 text-white",
        )}
      >
        <Icon size={17} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-ink">{notification.title}</p>
          {!notification.read && (
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-600" aria-label="Unread" />
          )}
        </div>
        <p className="mt-0.5 text-sm text-ink-muted">{notification.body}</p>
        <p className="mt-1.5 text-xs text-ink-muted">{timeAgo(notification.createdAt)}</p>
      </div>
    </div>
  );

  return (
    <div className="group relative">
      {notification.orderId ? (
        <Link href={`/orders/${notification.orderId}`} onClick={() => onMarkAsRead(notification.id)}>
          {inner}
        </Link>
      ) : (
        inner
      )}

      <div className="absolute top-3 right-3 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        {!notification.read && (
          <button
            type="button"
            onClick={() => onMarkAsRead(notification.id)}
            aria-label="Mark as read"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink-muted shadow-sm hover:text-brand-600"
          >
            <Check size={13} />
          </button>
        )}
        <button
          type="button"
          onClick={() => onDelete(notification.id)}
          aria-label="Delete notification"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink-muted shadow-sm hover:text-red-500"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
