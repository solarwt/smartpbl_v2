import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script"; // ✅ 引入 Script 组件
import ClientLayout from "./ClientLayout";

export const metadata: Metadata = {
  title: "SmartPBL",
  description: "AI-powered PBL platform",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="antialiased"
        style={{
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
        }}
      >
        {/* ✅ 插入 Plausible 脚本 */}
        <Script
          defer
          data-domain="smartpbl.cn"
          src="https://plausible.io/js/script.js"
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
