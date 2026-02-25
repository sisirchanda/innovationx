"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { loginUser, setIxToken } from "@/lib/localAuth";

export default function SigninPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

	async function onSignin(e: React.FormEvent) {
	  e.preventDefault();
	  setMsg(null);
	  setBusy(true);

	  try {
		const { token } = await loginUser(email, password);
		setIxToken(token);
		router.push("/dashboard");
	  } catch (err: any) {
		setMsg(err?.message ?? "Sign-in failed");
	  } finally {
		setBusy(false);
	  }
	}

  async function onGoogle() {
    setMsg(null);
    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
    } catch (err: any) {
      setMsg(err?.message ?? "Google sign-in failed");
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md border rounded-xl p-6">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <p className="text-sm text-gray-600 mt-1">Welcome back</p>

        <form onSubmit={onSignin} className="mt-6 space-y-4">
          <input
            className="border rounded-lg p-3 w-full"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="border rounded-lg p-3 w-full"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            disabled={busy}
            className="w-full rounded-lg bg-black text-white p-3 disabled:opacity-50"
            type="submit"
          >
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px bg-gray-200 flex-1" />
          <span className="text-xs text-gray-500">OR</span>
          <div className="h-px bg-gray-200 flex-1" />
        </div>

        <button
          onClick={onGoogle}
          disabled={busy}
          className="w-full rounded-lg border p-3 disabled:opacity-50"
          type="button"
        >
          Continue with Google
        </button>

        {msg && <p className="mt-4 text-sm">{msg}</p>}

        <p className="mt-6 text-sm text-gray-600">
          New here?{" "}
          <a className="underline" href="/signup">
            Create an account
          </a>
        </p>
      </div>
    </main>
  );
}