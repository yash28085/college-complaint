"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    // Check for admin token in localStorage
    const adminToken = localStorage.getItem("adminToken");
    const adminData = localStorage.getItem("adminData");

    if (!adminToken || !adminData) {
      router.push("/admin/login");
    }
  }, [router]);

  return <>{children}</>;
}
