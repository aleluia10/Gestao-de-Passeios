import "./globals.css";
import { Manrope } from "next/font/google";
const font = Manrope({ subsets: ["latin"], variable: "--font-sans" });
export const metadata = { title: "Gestão de Passeios", description: "Reservas, programação e Ordens de Serviço" };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body className={font.variable + " font-sans"}>{children}</body></html>;
}
