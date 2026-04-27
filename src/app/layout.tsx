import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Udaan world School",
  description: "Premium Animated School Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="dark-gradient">
        {children}
      </body>
    </html>
  );
}