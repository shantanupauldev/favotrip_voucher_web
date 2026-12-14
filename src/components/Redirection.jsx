"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Redirection() {
  const router = useRouter();

  useEffect(() => {
    const redirectUrl = `/`;

    router.replace(redirectUrl);
  }, [router]);

  return null;
}
