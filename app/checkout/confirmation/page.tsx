import type { Metadata } from "next";
import { ConfirmationClient } from "@/components/checkout/ConfirmationClient";

export const metadata: Metadata = {
  title: "Order confirmed — QUICK",
  robots: { index: false },
};

export default function ConfirmationPage() {
  return <ConfirmationClient />;
}
