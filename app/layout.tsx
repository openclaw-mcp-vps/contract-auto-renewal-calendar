import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contract Auto-Renewal Calendar — Never Miss a Renewal Deadline",
  description: "AI-powered contract renewal tracking. Upload contracts, extract renewal dates automatically, and sync smart reminders to Google or Outlook calendar."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4aa95200-7009-4b77-a711-c758259d0b46"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
