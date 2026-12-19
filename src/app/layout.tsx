// Tüm sayfaların ortak iskeleti: üst menü ve içerik alanı.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etkinlik Kayıt",
  description: "Etkinlik oluşturma, katılımcı kaydı ve check-in uygulaması",
};

// Sayfa çizilmeden önce kayıtlı temayı uygular; böylece ilk yüklemede yanıp sönme olmaz.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <header className="site-header">
          <Link href="/" className="site-title">
            Etkinlik Kayıt
          </Link>
          <div className="header-actions">
            <ThemeToggle />
            <Link href="/events/new" className="button">
              Yeni etkinlik
            </Link>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
