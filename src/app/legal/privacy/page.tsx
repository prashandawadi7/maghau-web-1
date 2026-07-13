import { ComingSoonPage } from "@/components/shared/ComingSoonPage";
import { FileText } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: false },
};

export default function LegalPage() {
  return (
    <ComingSoonPage
      icon={FileText}
      title="Privacy Policy"
      description="We're finalizing this policy before launch. Please check back shortly, or contact us directly with any questions."
    />
  );
}
