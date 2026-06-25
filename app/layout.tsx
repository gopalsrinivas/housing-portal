import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ThemeToggle from "@/components/ThemeToggle";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Housing Portal",
  description: "Multi Application Housing Portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body className="bg-gray-100 min-h-screen">

        <Toaster position="top-right" />

        <Navbar />

        <div
          className="
            max-w-7xl
            mx-auto
            px-6
            pt-4
            flex
            justify-end
          "
        >
          <ThemeToggle />
        </div>

        <main
          className="
            max-w-7xl
            mx-auto
            p-6
          "
        >
          {children}
        </main>

      </body>
    </html>
  );
}