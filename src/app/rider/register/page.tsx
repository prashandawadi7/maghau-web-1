import { ComingSoonPage } from "@/components/shared/ComingSoonPage";
import { ClipboardList } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rider Registration",
  robots: { index: false, follow: false },
};

export default function RiderRegisterPage() {
  return (
    <ComingSoonPage
      icon={ClipboardList}
      title="Registration form coming soon"
      description="Our rider application (personal details, vehicle info, and documents) is almost ready. Check back shortly."
      primaryAction={{ label: "Learn more", href: "/rider" }}
    />
  );
}
