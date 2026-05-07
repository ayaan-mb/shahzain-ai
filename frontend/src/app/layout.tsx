import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SHAHZAIN AI",
  description: "Futuristic AI assistant platform"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
