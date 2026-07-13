import { ComingSoonPage } from "@/components/shared/ComingSoonPage";
import { ClipboardList } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merchant Registration",
  robots: { index: false, follow: false },
};

export default function PartnerRegisterPage() {
  return (
    <ComingSoonPage
      icon={ClipboardList}
      title="Registration form coming soon"
      description="Our multi-step merchant application (business details, store info, and documents) is almost ready. Check back shortly."
      primaryAction={{ label: "Learn more", href: "/partner" }}
    />
  );
}
