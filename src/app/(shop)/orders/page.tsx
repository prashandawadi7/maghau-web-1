import { OrderHistoryList } from "@/components/orders/OrderHistoryList";
import { Container } from "@/components/ui/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Orders",
  description: "View, track, and manage your MAGHAU orders.",
};

export default function OrdersPage() {
  return (
    <main>
      <Container className="py-8">
        <h1 className="text-xl font-semibold text-ink sm:text-2xl">Your Orders</h1>
        <div className="mt-6">
          <OrderHistoryList />
        </div>
      </Container>
    </main>
  );
}
