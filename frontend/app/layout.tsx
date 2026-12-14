// layout.tsx wraps every page. Whatever you put here shows on all pages.
import "./globals.css"; // loads Tailwind

export const metadata = { title: "URL Shortener" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-blue-50 text-gray-800">{children}</body>
    </html>
  );
}
