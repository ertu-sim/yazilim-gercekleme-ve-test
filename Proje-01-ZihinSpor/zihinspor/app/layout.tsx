import Link from "next/link";
import "./globals.css";

export const metadata = { title: "ZihinSpor", description: "Ücretsiz, hesapsız zihin egzersizleri" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <nav><Link href="/">ZihinSpor</Link><Link href="/ilerleme">İlerleme</Link></nav>
        {children}
      </body>
    </html>
  );
}
