import { OrderDetailView } from "@/components/orders/OrderDetailView";
import type { Metadata } from "next";

interface OrderPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: OrderPageProps): Promise<Metadata> {
  const { id } = await params;
  return { title: `Order ${id}` };
}

export default async function OrderDetailPage({ params }: OrderPageProps) {
  const { id } = await params;
  return (
    <main>
      <OrderDetailView orderId={id} />
    </main>
  );
}
