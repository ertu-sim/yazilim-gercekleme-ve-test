import "./globals.css";
export const metadata = { title: "EsnafAI", description: "Esnaf için sesli ve yazılı randevu asistanı" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="tr"><body className="bg-slate-100 text-slate-900">{children}</body></html>;
}
