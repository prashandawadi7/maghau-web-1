import { ComingSoonPage } from "@/components/shared/ComingSoonPage";
import { Store } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partner With Us",
  description: "Register your store on MAGHAU and reach customers across Bharatpur.",
};

export default function PartnerPage() {
  return (
    <ComingSoonPage
      icon={Store}
      title="Partner applications open soon"
      description="We're putting the finishing touches on merchant onboarding. Check back shortly to register your store on MAGHAU."
    />
  );
}
