import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { PackageX } from "lucide-react";

export default function ProductNotFound() {
  return (
    <Container>
      <EmptyState
        icon={PackageX}
        title="We couldn't find that product"
        description="It may have been removed or the link is incorrect."
        action={<Button href="/dashboard">Back to Dashboard</Button>}
        className="py-24"
      />
    </Container>
  );
}
