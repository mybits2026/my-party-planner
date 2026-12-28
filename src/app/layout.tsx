import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "My Party Planner",
  description: "Personal wedding reception planner: reception details, guest list, and RSVPs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body>
        <main className="min-h-screen bg-background text-foreground">{children}</main>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
