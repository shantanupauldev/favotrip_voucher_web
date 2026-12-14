"use client";
import { useSearchParams } from "next/navigation";
import ThankYou from "@/components/ThankYou";

export default function SearchParamsWrapper() {
  const params = useSearchParams();
  const redirectStatus = params.get("redirect_status");
  return <ThankYou redirectStatus={redirectStatus} />;
}
