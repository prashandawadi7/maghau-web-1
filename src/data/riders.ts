import type { Rider } from "@/types/checkout";

/**
 * Placeholder riders — no `riders` table exists yet (the Rider App is a
 * separate future build). Orders reference a rider by `riderId` once
 * they reach "rider_assigned"; this lookup stands in for a real join.
 */
export const riders: Rider[] = [
  { id: "r1", name: "Sujan Thapa", phone: "+977 984-1234567", initials: "ST", rating: 4.8 },
  { id: "r2", name: "Bikash Gurung", phone: "+977 985-7654321", initials: "BG", rating: 4.9 },
  { id: "r3", name: "Anita Rai", phone: "+977 986-1122334", initials: "AR", rating: 4.7 },
];

export function getRiderById(id: string | undefined): Rider | undefined {
  return riders.find((r) => r.id === id);
}
