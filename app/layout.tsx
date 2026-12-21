import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

const title = "COSMIAN TECHNOLOGIES | AI & Product Engineering";
const description = "COSMIAN TECHNOLOGIES builds AI-powered solutions, scalable software products, and intelligent digital experiences.";
export const metadata: Metadata = {
  title, description,
  openGraph: { type: "website", title, description, siteName: "COSMIAN TECHNOLOGIES" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
