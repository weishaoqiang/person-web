import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: { default: "韦少强｜高级前端工程师", template: "%s｜韦少强" },
  description: "10年+前端开发经验，专注复杂系统、微前端、数字孪生、实时视频与工程化体系。",
  keywords: ["高级前端工程师", "前端架构", "微前端", "数字孪生", "工程化"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body><Header /><main>{children}</main><Footer /></body></html>;
}
