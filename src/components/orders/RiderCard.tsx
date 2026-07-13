import { getRiderById } from "@/data/riders";
import { Phone, Star } from "lucide-react";

export function RiderCard({ riderId }: { riderId?: string }) {
  const rider = getRiderById(riderId);
  if (!rider) return null;

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border p-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700">
        {rider.initials}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">{rider.name}</p>
        <div className="mt-0.5 flex items-center gap-1 text-xs text-ink-muted">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          {rider.rating} · Your delivery rider
        </div>
      </div>
      <a
        href={`tel:${rider.phone.replace(/\s/g, "")}`}
        aria-label={`Call ${rider.name}`}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white transition-colors hover:bg-brand-700"
      >
        <Phone size={16} />
      </a>
    </div>
  );
}
