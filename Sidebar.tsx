"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, CalendarDays, FileText, ClipboardPlus, Users, Package, Wallet, BarChart3, History, UserCog, Settings, Compass, LogOut, Menu, X } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/programacao", label: "Programação semanal", icon: CalendarDays },
  { href: "/ordens", label: "Ordens de Serviço", icon: FileText },
  { href: "/reservas/nova", label: "Cadastro de reservas", icon: ClipboardPlus },
  { href: "/passageiros", label: "Passageiros", icon: Users },
  { href: "/pacotes", label: "Pacotes", icon: Package },
  { href: "/pagamentos", label: "Pagamentos", icon: Wallet },
  { href: "/relatorios", label: "Relatórios", icon: BarChart3 },
  { href: "/historico", label: "Histórico de atividades", icon: History },
  { href: "/usuarios", label: "Usuários", icon: UserCog, admin: true },
  { href: "/configuracoes", label: "Configurações", icon: Settings },
];
export default function Sidebar({ name, role }: { name: string; role: "admin" | "colaborador" }) {
  const path = usePathname(); const router = useRouter(); const [open, setOpen] = useState(false);
  async function logout() { await supabaseBrowser().auth.signOut(); router.replace("/login"); router.refresh(); }
  return (<>
    <header className="flex items-center justify-between bg-navy px-4 py-3 text-white lg:hidden">
      <span className="flex items-center gap-2 font-bold"><Compass size={20} className="text-emerald-400" /> Gestão de Passeios</span>
      <button aria-label="Abrir menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
    <aside className={`${open ? "block" : "hidden"} w-full bg-navy text-white lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col`}>
      <div className="hidden items-center gap-2 px-6 py-6 text-lg font-bold lg:flex"><Compass className="text-emerald-400" /> Gestão de Passeios</div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {items.filter(i => !i.admin || role === "admin").map(({ href, label, icon: Icon }) => {
          const active = path.startsWith(href.split("/").slice(0, 2).join("/"));
          return <Link key={href} href={href} onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5"}`}>
            <Icon size={18} className={active ? "text-emerald-400" : ""} />{label}</Link>;
        })}
      </nav>
      <div className="border-t border-white/10 p-4 text-sm">
        <p className="font-semibold">{name}</p><p className="text-white/60">{role === "admin" ? "Administrador" : "Colaborador"}</p>
        <button onClick={logout} className="mt-3 flex items-center gap-2 text-white/70 hover:text-white"><LogOut size={16} /> Sair</button>
      </div>
    </aside></>);
}
