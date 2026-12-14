"use client"; // this page uses state and clicks, so it runs in the browser
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Register() {
  // state = values that React remembers and re-draws the page when they change
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();  

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // stop the browser from reloading the page

    // send the form to the backend (next.config.js forwards /api to port 5000)
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();

    if (!res.ok) {
      setError(data.error); // show the backend's error message
      return;
    }

    // save the login token in the browser, then open the dashboard
    localStorage.setItem("token", data.token);
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold text-blue-600">Sign Up</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit" className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700">
            Sign Up
          </button>
        </form>

        {error && <p className="mt-4 text-center text-sm text-red-600">{error}</p>}

        <p className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-blue-600 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
