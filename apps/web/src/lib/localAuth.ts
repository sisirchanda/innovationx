const API = process.env.NEXT_PUBLIC_API_URL!;

export async function registerUser(payload: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}) {
  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Register failed");
  }

  return res.json() as Promise<{ token: string }>;
}

export async function loginUser(email: string, password: string) {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{ token: string; user: any }>;
}

export function setIxToken(token: string) {
  localStorage.setItem("ix_token", token);
}