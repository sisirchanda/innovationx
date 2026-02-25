export default function Home() {
  return (
    <main className="min-h-screen p-6">
      <h1 className="text-3xl font-semibold">InnovationX</h1>
      <p className="mt-2 text-gray-700">Welcome. Please sign in.</p>

      <div className="mt-6 flex gap-3">
        <a className="rounded-lg bg-black text-white px-4 py-2" href="/signin">
          Sign in
        </a>
        <a className="rounded-lg border px-4 py-2" href="/signup">
          Sign up
        </a>
      </div>
    </main>
  );
}