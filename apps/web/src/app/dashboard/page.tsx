"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [msg, setMsg] = useState("Loading...");

  useEffect(() => {
    (async () => {
      try {
        const data = await apiFetch("/me");
        setUser(data.user);
      } catch (e: any) {
        setMsg("Not authenticated");
      }
    })();
  }, []);

  if (!user) return <div className="p-6">{msg}</div>;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="mt-4">Welcome {user.firstName} 👋</p>
      <p>Email: {user.email}</p>
      <p>Provider: {user.authProvider}</p>
    </main>
  );
}