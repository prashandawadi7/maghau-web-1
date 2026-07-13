import { ComingSoonPage } from "@/components/shared/ComingSoonPage";
import { Bike } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Rider",
  description: "Apply to deliver for MAGHAU across Bharatpur, Chitwan.",
};

export default function RiderPage() {
  return (
    <ComingSoonPage
      icon={Bike}
      title="Rider applications open soon"
      description="We're finalizing rider onboarding. Check back shortly to apply and start delivering with MAGHAU."
    />
  );
}
