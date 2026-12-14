"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// the shape of one link coming from the backend (same fields as the backend schema)
type Url = {
  _id: string;
  originalUrl: string;
  shortCode: string;
  clicks: number;
  expiresAt: string | null;
  lastAccessedAt: string | null;
  createdAt: string;
};

// turns "2026-12-20T10:30:00.000Z" into a readable date and time
function showDate(date: string | null) {
  return date ? new Date(date).toLocaleString() : "Never";
}

export default function Dashboard() {
  const [urls, setUrls] = useState<Url[]>([]);
  const [originalUrl, setOriginalUrl] = useState("");
  const [expiresAt, setExpiresAt] = useState(""); // optional expiry date and time
  const [error, setError] = useState("");
  const router = useRouter();

  // every backend request for links needs the token (this proves who you are)
  function authHeaders() {
    return {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.getItem("token"),
    };
  }

  async function loadUrls() {
    const res = await fetch("/api/urls", { headers: authHeaders() });
    if (res.status === 401) {
      router.push("/login"); // not logged in (or token expired)
      return;
    }
    setUrls(await res.json());
  }

  // useEffect with [] runs once, when the page first opens
  useEffect(() => {
    loadUrls();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/urls", {
      method: "POST",
      headers: authHeaders(),
      // expiresAt is optional: empty means the link never expires
      body: JSON.stringify({
        originalUrl,
        expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null,
      }),
    });
    const data = await res.json();

    if (!res.ok) {
      setError(data.error);
      return;
    }

    setError("");
    setOriginalUrl("");
    setExpiresAt("");
    loadUrls(); // reload the list so the new link appears
  }

  function logout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600">My Short Links</h1>
        <button onClick={logout} className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600">
          Logout
        </button>
      </div>

      <form onSubmit={handleCreate} className="mb-6 space-y-3 rounded-xl bg-white p-4 shadow">
        <input
          className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
          type="url"
          placeholder="https://example.com"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          required
        />
        <div className="flex gap-2">
          <input
            className="flex-1 rounded-lg border px-3 py-2 outline-none focus:border-blue-500"
            type="datetime-local"
            value={expiresAt}
            onChange={(e) => setExpiresAt(e.target.value)}
          />
          <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
            Shorten
          </button>
        </div>
        <p className="text-xs text-gray-400">Expiry date and time is optional. Leave it empty for no expiry.</p>
      </form>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      {urls.length === 0 && <p className="text-gray-500">No links yet.</p>}

      <div className="space-y-3">
        {urls.map((url) => (
          <div key={url._id} className="rounded-xl bg-white p-4 shadow">
            <a href={"/" + url.shortCode} target="_blank" className="font-semibold text-blue-600 hover:underline">
              {typeof window !== "undefined" ? window.location.origin : ""}/{url.shortCode}
            </a>
            <p className="break-all text-sm text-gray-600">{url.originalUrl}</p>
            <div className="mt-2 space-y-0.5 text-xs text-gray-500">
              <p>Clicks: {url.clicks}</p>
              <p>Created: {showDate(url.createdAt)}</p>
              <p>Expires: {showDate(url.expiresAt)}</p>
              <p>Last opened: {url.lastAccessedAt ? showDate(url.lastAccessedAt) : "Not yet"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
