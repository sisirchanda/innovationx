"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { setIxToken } from "@/lib/localAuth";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [msg, setMsg] = useState("Completing sign-in...");

  useEffect(() => {
    (async () => {
      try {
        // 1) Get Supabase session created by Google OAuth redirect
        const { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
        if (sessionErr) throw sessionErr;

        const accessToken = sessionData.session?.access_token;
        if (!accessToken) {
          setMsg("No Supabase session found. Please try Google sign-in again.");
          return;
        }

        // 2) Get user info (email)
        const { data: userData, error: userErr } = await supabase.auth.getUser();
        if (userErr) throw userErr;

        const email = userData.user?.email;
        if (!email) {
          setMsg("Google account has no email. Cannot continue.");
          return;
        }

        // 3) Exchange for InnovationX JWT (ix_token)
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/google/exchange`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // we send Supabase token too (useful later when we verify it server-side)
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            email,
            firstName: (userData.user?.user_metadata as any)?.first_name,
            lastName: (userData.user?.user_metadata as any)?.last_name,
          }),
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || "Google exchange failed");
        }

        const json = await res.json();
        setIxToken(json.token);

        setMsg("Signed in. Redirecting...");
        router.replace("/dashboard");
      } catch (e: any) {
        setMsg(e?.message ?? "Callback failed");
      }
    })();
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md border rounded-xl p-6">
        <h1 className="text-xl font-semibold">Auth callback</h1>
        <p className="mt-2 text-sm text-gray-600">{msg}</p>
      </div>
    </main>
  );
}