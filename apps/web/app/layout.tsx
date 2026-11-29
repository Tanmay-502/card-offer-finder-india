import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/service-worker-register";

export const metadata: Metadata = {
  title: "CardScout — Find your best card offer",
  description: "Compare verified Indian bank-card offers before checkout.",
  applicationName: "CardScout",
};
export const viewport: Viewport = { themeColor: "#172554", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<ServiceWorkerRegister /></body></html>;
}
