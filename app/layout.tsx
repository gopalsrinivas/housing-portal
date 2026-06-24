import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";


export const metadata: Metadata = {
  title: "Housing Portal",
  description: "Multi Application Housing Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-gray-100 min-h-screen">
  <Toaster position="top-right" />

  <Navbar />

  <main className="max-w-7xl mx-auto p-6">
    {children}
  </main>
</body>
    </html>
  );
}