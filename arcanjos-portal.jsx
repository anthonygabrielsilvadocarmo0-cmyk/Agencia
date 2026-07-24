import React, { useState, useMemo } from "react";
import {
  LayoutDashboard, Instagram as InstaIcon, CalendarDays, MessageSquareText,
  FolderOpen, DollarSign, BarChart3, LifeBuoy, User, LogOut, Bell, Search,
  TrendingUp, TrendingDown, Heart, MessageCircle, Share2, Bookmark, Eye,
  Users, CheckCircle2, Clock, XCircle, AlertCircle, Download, Copy, Upload,
  Send, Plus, ChevronRight, ChevronLeft, Building2, Phone, Mail, Lock,
  ArrowRight, Sparkles, FileText, Image as ImageIcon, Video, Palette,
  Receipt, X, Star, Menu, Shield, Settings, ClipboardList, PlayCircle
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell
} from "recharts";

/* ---------------------------------------------------------------
   ARCANJOS SOCIAL LUMEN — Portal do Cliente
   Design tokens
   Navy   #0A3A57 (base) / #062338 (deep, sidebar)
   Lumen  #F4E838 (signature glow yellow, used sparingly)
   Success #22C55E   Warning #F5A623   Danger #EF4444   Info #3B82F6
----------------------------------------------------------------*/

const COLORS = {
  navyDeep: "#062338",
  navy: "#0A3A57",
  navySoft: "#0F4C6B",
  lumen: "#F4E838",
  success: "#1FA971",
  warning: "#F0A93A",
  danger: "#E75454",
  info: "#3E82E5",
  ink: "#0B2436",
  paper: "#F6F8FA",
};

const fontImport = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
`;

/* ---------------------------- Mock Data ---------------------------- */

const client = {
  company: "Cantinho do Sorvete",
  contactName: "Marina Alves",
  plan: "Plano Lumen Pro",
  status: "Ativo",
  startDate: "12/03/2025",
  dueDate: "12/08/2026",
  nextMeeting: "28/07/2026 · 15h00",
  accountManager: "Rafael Souza",
  instagram: "@cantinhodosorvete",
  email: "marina@cantinhodosorvete.com.br",
  phone: "(11) 98211-4432",
};

const igMonthly = [
  { m: "Fev", followers: 4820, reach: 21000, eng: 3.1 },
  { m: "Mar", followers: 5120, reach: 25400, eng: 3.6 },
  { m: "Abr", followers: 5390, reach: 28900, eng: 3.4 },
  { m: "Mai", followers: 5810, reach: 33200, eng: 4.0 },
  { m: "Jun", followers: 6205, reach: 39750, eng: 4.6 },
  { m: "Jul", followers: 6690, reach: 46200, eng: 5.1 },
];

const contentSplit = [
  { name: "Posts", value: 18, color: COLORS.info },
  { name: "Reels", value: 12, color: COLORS.lumen },
  { name: "Stories", value: 34, color: COLORS.success },
];

const topPosts = [
  { title: "Sorvete de pistache — bastidores", type: "Reel", likes: 3120, comments: 214, shares: 98 },
  { title: "Promoção dia dos namorados", type: "Post", likes: 1890, comments: 87, shares: 44 },
  { title: "Enquete: novo sabor?", type: "Story", likes: 940, comments: 156, shares: 12 },
];

const kpis = [
  { label: "Seguidores", value: "6.690", delta: "+7,8%", up: true, icon: Users },
  { label: "Alcance", value: "46,2K", delta: "+16,2%", up: true, icon: Eye },
  { label: "Engajamento", value: "5,1%", delta: "+0,5pp", up: true, icon: TrendingUp },
  { label: "Curtidas", value: "12,4K", delta: "+9,1%", up: true, icon: Heart },
  { label: "Comentários", value: "981", delta: "+3,4%", up: true, icon: MessageCircle },
  { label: "Compart.", value: "412", delta: "-2,1%", up: false, icon: Share2 },
  { label: "Salvos", value: "705", delta: "+11,0%", up: true, icon: Bookmark },
  { label: "Posts/Reels/Stories", value: "18 / 12 / 34", delta: "no mês", up: true, icon: InstaIcon },
];

const calendarDays = {
  3: [{ type: "Post", title: "Novo sabor: Maracujá com flor de sal" }],
  6: [{ type: "Story", title: "Enquete de sabores" }],
  9: [{ type: "Reel", title: "Bastidores da produção" }],
  12: [{ type: "Campanha", title: "Promoção de verão" }],
  15: [{ type: "Post", title: "Depoimento de cliente" }],
  18: [{ type: "Story", title: "Bastidores da equipe" }],
  22: [{ type: "Reel", title: "Receita especial com sorvete" }],
  27: [{ type: "Post", title: "Anúncio de parceria local" }],
};

const typeStyle = {
  Post: { bg: "#E7F0FF", fg: COLORS.info },
  Story: { bg: "#FFF3DC", fg: COLORS.warning },
  Reel: { bg: "#FCF6C8", fg: "#8A7C00" },
  Campanha: { bg: "#E6F8EF", fg: COLORS.success },
};

const requestsSeed = [
  { id: 1, title: "Trocar foto de perfil do Instagram", priority: "Média", status: "Concluído", date: "02/07/2026" },
  { id: 2, title: "Criar arte para promoção de aniversário", priority: "Alta", status: "Em andamento", date: "10/07/2026" },
  { id: 3, title: "Revisar legenda do último Reel", priority: "Baixa", status: "Em análise", date: "18/07/2026" },
  { id: 4, title: "Solicitar relatório antecipado", priority: "Média", status: "Cancelado", date: "05/06/2026" },
];

const statusMeta = {
  "Em análise": { bg: "#E7F0FF", fg: COLORS.info, icon: Clock },
  "Em andamento": { bg: "#FFF3DC", fg: "#9A6B00", icon: AlertCircle },
  "Concluído": { bg: "#E6F8EF", fg: COLORS.success, icon: CheckCircle2 },
  "Cancelado": { bg: "#FDEAEA", fg: COLORS.danger, icon: XCircle },
};

const files = [
  { name: "Contrato_Arcanjos_2026.pdf", cat: "Contrato", icon: FileText, size: "482 KB" },
  { name: "NF_Julho_2026.pdf", cat: "Nota Fiscal", icon: Receipt, size: "128 KB" },
  { name: "Manual_Identidade_Visual.pdf", cat: "Identidade Visual", icon: Palette, size: "6,1 MB" },
  { name: "Logo_Principal.png", cat: "Logos", icon: ImageIcon, size: "980 KB" },
  { name: "Arte_Promocao_Verao.psd", cat: "Artes", icon: Palette, size: "18,4 MB" },
  { name: "Reel_Bastidores_Final.mp4", cat: "Vídeos", icon: Video, size: "64,2 MB" },
  { name: "Sessao_Fotos_Produtos.zip", cat: "Fotos", icon: ImageIcon, size: "142 MB" },
  { name: "Briefing_Campanha.docx", cat: "Documentos", icon: FileText, size: "88 KB" },
];

const monthlyPayments = [
  { month: "Janeiro", status: "Pago" },
  { month: "Fevereiro", status: "Pago" },
  { month: "Março", status: "Pago" },
  { month: "Abril", status: "Pago" },
  { month: "Maio", status: "Pago" },
  { month: "Junho", status: "A vencer" },
  { month: "Julho", status: "Em atraso" },
];

const paymentMeta = {
  "Pago": { bg: "#E6F8EF", fg: COLORS.success, icon: CheckCircle2 },
  "A vencer": { bg: "#FFF3DC", fg: "#9A6B00", icon: Clock },
  "Em atraso": { bg: "#FDEAEA", fg: COLORS.danger, icon: XCircle },
};

const chatSeed = [
  { from: "agency", text: "Olá Marina! Tudo certo com a arte da campanha de verão, aprovamos e já entra no ar amanhã. ☀️", time: "09:14" },
  { from: "client", text: "Perfeito! Muito obrigada pela agilidade 🙏", time: "09:20" },
  { from: "agency", text: "Podemos aproveitar e agendar a reunião de resultados para o dia 28?", time: "09:22" },
];

const adminClients = [
  { name: "Cantinho do Sorvete", plan: "Lumen Pro", status: "Ativo", due: "12/08/2026", manager: "Rafael Souza" },
  { name: "Padaria Trigo Dourado", plan: "Lumen Start", status: "Ativo", due: "05/08/2026", manager: "Bianca Lima" },
  { name: "Studio Fit Performance", plan: "Lumen Pro", status: "Em atraso", due: "01/07/2026", manager: "Rafael Souza" },
  { name: "Café das Artes", plan: "Lumen Essencial", status: "Ativo", due: "20/08/2026", manager: "Bianca Lima" },
];

/* ---------------------------- UI Bits ---------------------------- */

function Pill({ bg, fg, icon: Icon, children }) {
  return (
    <span
      style={{ background: bg, color: fg }}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
    >
      {Icon && <Icon size={13} strokeWidth={2.4} />}
      {children}
    </span>
  );
}

function Card({ children, className = "", style }) {
  return (
    <div
      style={{ boxShadow: "0 1px 2px rgba(10,42,60,0.04), 0 8px 24px -12px rgba(10,42,60,0.10)", ...style }}
      className={`bg-white rounded-2xl border border-[#E7EDF1] ${className}`}
    >
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-4 flex-wrap gap-3">
      <div>
        {eyebrow && (
          <div style={{ color: COLORS.navySoft, letterSpacing: "0.08em" }} className="text-[11px] font-bold uppercase mb-1">
            {eyebrow}
          </div>
        )}
        <h2 style={{ color: COLORS.ink, fontFamily: "Sora, sans-serif" }} className="text-xl font-bold">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "instagram", label: "Instagram", icon: InstaIcon },
  { key: "calendar", label: "Calendário", icon: CalendarDays },
  { key: "requests", label: "Solicitações", icon: MessageSquareText },
  { key: "files", label: "Arquivos", icon: FolderOpen },
  { key: "financial", label: "Financeiro", icon: DollarSign },
  { key: "reports", label: "Relatórios", icon: BarChart3 },
  { key: "support", label: "Suporte", icon: LifeBuoy },
  { key: "profile", label: "Perfil", icon: User },
];

/* ---------------------------- Login ---------------------------- */

function LoginScreen({ onLogin, onAdminPeek }) {
  const [email, setEmail] = useState("marina@cantinhodosorvete.com.br");
  const [pw, setPw] = useState("••••••••");

  return (
    <div style={{ background: COLORS.navyDeep }} className="min-h-screen w-full flex items-center justify-center relative overflow-hidden px-4">
      <style>{fontImport}</style>
      {/* ambient glow — Lumen signature */}
      <div style={{
        position: "absolute", top: "-10%", left: "50%", transform: "translateX(-50%)",
        width: 900, height: 900, borderRadius: "50%",
        background: `radial-gradient(circle, ${COLORS.lumen}22 0%, transparent 65%)`,
      }} />
      <div style={{
        position: "absolute", bottom: "-20%", right: "-10%",
        width: 600, height: 600, borderRadius: "50%",
        background: `radial-gradient(circle, ${COLORS.info}1a 0%, transparent 70%)`,
      }} />

      <div className="relative z-10 w-full max-w-[420px]">
        <div className="text-center mb-8">
          <div style={{ fontFamily: "Sora, sans-serif" }} className="leading-tight">
            <span style={{ color: COLORS.lumen }} className="block text-2xl font-extrabold tracking-tight">ARCANJOS SOCIAL</span>
            <span className="block text-4xl font-extrabold tracking-tight" style={{ color: "#fff" }}>LUMEN</span>
          </div>
          <div style={{ color: "#B9CBD8" }} className="text-sm mt-2 tracking-wide">Portal do Cliente</div>
        </div>

        <Card style={{ background: "#0D3149", border: "1px solid #14435F" }} className="p-7">
          <h1 style={{ fontFamily: "Sora, sans-serif" }} className="text-white text-lg font-bold mb-1">Entrar na sua conta</h1>
          <p style={{ color: "#9FB6C6" }} className="text-sm mb-6">Acompanhe seu contrato e resultados em um só lugar.</p>

          <label style={{ color: "#CBDCE6" }} className="text-xs font-semibold block mb-1.5">E-mail</label>
          <div className="relative mb-4">
            <Mail size={16} style={{ color: "#6E93A8" }} className="absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ background: "#092A3F", border: "1px solid #164C69", color: "#fff" }}
              className="w-full rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2"
              onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px ${COLORS.lumen}55`)}
              onBlur={(e) => (e.target.style.boxShadow = "none")}
            />
          </div>

          <label style={{ color: "#CBDCE6" }} className="text-xs font-semibold block mb-1.5">Senha</label>
          <div className="relative mb-2">
            <Lock size={16} style={{ color: "#6E93A8" }} className="absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              style={{ background: "#092A3F", border: "1px solid #164C69", color: "#fff" }}
              className="w-full rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none"
              onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px ${COLORS.lumen}55`)}
              onBlur={(e) => (e.target.style.boxShadow = "none")}
            />
          </div>

          <div className="text-right mb-5">
            <button style={{ color: COLORS.lumen }} className="text-xs font-semibold hover:underline">Esqueci minha senha</button>
          </div>

          <button
            onClick={onLogin}
            style={{ background: COLORS.lumen, color: COLORS.navyDeep }}
            className="w-full rounded-xl py-2.5 font-bold text-sm flex items-center justify-center gap-2 hover:brightness-95 transition mb-3"
          >
            Entrar <ArrowRight size={16} />
          </button>

          <button
            style={{ border: "1px solid #245A78", color: "#DCEAF2" }}
            className="w-full rounded-xl py-2.5 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-white/5 transition"
          >
            <Sparkles size={15} /> Solicitar orçamento
          </button>
        </Card>

        <button onClick={onAdminPeek} style={{ color: "#7C9DB0" }} className="w-full text-center text-xs mt-5 hover:text-white transition">
          Acessar como administrador →
        </button>
      </div>
    </div>
  );
}

/* ---------------------------- Layout ---------------------------- */

function Sidebar({ view, setView, mobileOpen, setMobileOpen, onLogout }) {
  return (
    <>
      {mobileOpen && (
        <div onClick={() => setMobileOpen(false)} className="fixed inset-0 bg-black/40 z-30 lg:hidden" />
      )}
      <aside
        style={{ background: COLORS.navyDeep }}
        className={`fixed lg:sticky top-0 h-screen w-64 z-40 flex flex-col transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="px-5 pt-6 pb-5" style={{ borderBottom: "1px solid #10405A" }}>
          <div style={{ fontFamily: "Sora, sans-serif" }} className="leading-tight">
            <span style={{ color: COLORS.lumen }} className="block text-[13px] font-extrabold tracking-tight">ARCANJOS SOCIAL</span>
            <span className="block text-xl font-extrabold tracking-tight text-white">LUMEN</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV.map((item) => {
            const active = view === item.key;
            return (
              <button
                key={item.key}
                onClick={() => { setView(item.key); setMobileOpen(false); }}
                style={active ? { background: "#0F4C6B", color: "#fff" } : { color: "#9FB6C6" }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition hover:bg-white/5 relative"
              >
                {active && <span style={{ background: COLORS.lumen }} className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full" />}
                <item.icon size={17} strokeWidth={2} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="px-3 pb-5 pt-2" style={{ borderTop: "1px solid #10405A" }}>
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl mb-1" style={{ background: "#0A324A" }}>
            <div style={{ background: COLORS.lumen, color: COLORS.navyDeep }} className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0">
              CS
            </div>
            <div className="min-w-0">
              <div className="text-white text-xs font-semibold truncate">{client.company}</div>
              <div style={{ color: "#7C9DB0" }} className="text-[11px] truncate">{client.plan}</div>
            </div>
          </div>
          <button onClick={onLogout} style={{ color: "#9FB6C6" }} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium hover:bg-white/5 transition">
            <LogOut size={16} /> Sair
          </button>
        </div>
      </aside>
    </>
  );
}

function Topbar({ title, setMobileOpen }) {
  return (
    <div className="sticky top-0 z-20 bg-white/85 backdrop-blur border-b border-[#E7EDF1]">
      <div className="flex items-center justify-between px-5 lg:px-8 py-4">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden text-[#0A3A57]"><Menu size={22} /></button>
          <h1 style={{ fontFamily: "Sora, sans-serif", color: COLORS.ink }} className="text-lg font-bold">{title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-[#F0F3F6] rounded-xl px-3 py-2 w-56">
            <Search size={15} className="text-[#8CA0AC]" />
            <input placeholder="Buscar..." className="bg-transparent text-sm outline-none w-full placeholder:text-[#8CA0AC]" />
          </div>
          <button className="relative w-9 h-9 rounded-xl bg-[#F0F3F6] flex items-center justify-center text-[#0A3A57]">
            <Bell size={17} />
            <span style={{ background: COLORS.danger }} className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" />
          </button>
          <div style={{ background: COLORS.navy }} className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-xs">CS</div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Dashboard ---------------------------- */

function DashboardView() {
  return (
    <div className="space-y-6">
      <Card style={{ background: `linear-gradient(120deg, ${COLORS.navy}, ${COLORS.navySoft})` }} className="p-6 lg:p-7 relative overflow-hidden">
        <div style={{ background: `radial-gradient(circle, ${COLORS.lumen}25 0%, transparent 70%)`, position: "absolute", top: -80, right: -60, width: 300, height: 300, borderRadius: "50%" }} />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 style={{ fontFamily: "Sora, sans-serif" }} className="text-white text-2xl font-bold mb-1">Olá, {client.company} 👋</h2>
            <p style={{ color: "#BFD6E3" }} className="text-sm">Aqui está o resumo do seu contrato e da sua conta com a Arcanjos Social Lumen.</p>
          </div>
          <Pill bg="rgba(31,169,113,0.15)" fg="#69E3B4" icon={CheckCircle2}>Contrato {client.status}</Pill>
        </div>

        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-5 gap-4 mt-7">
          {[
            { label: "Plano", value: client.plan, icon: Sparkles },
            { label: "Início", value: client.startDate, icon: CalendarDays },
            { label: "Vencimento", value: client.dueDate, icon: Clock },
            { label: "Próxima reunião", value: client.nextMeeting, icon: Users },
            { label: "Responsável", value: client.accountManager, icon: User },
          ].map((f, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }} className="rounded-xl p-3.5">
              <f.icon size={15} style={{ color: COLORS.lumen }} className="mb-2" />
              <div style={{ color: "#8EAAB9" }} className="text-[11px] font-medium mb-0.5">{f.label}</div>
              <div className="text-white text-sm font-semibold leading-tight">{f.value}</div>
            </div>
          ))}
        </div>
      </Card>

      <div>
        <SectionTitle eyebrow="Instagram · Julho 2026" title="Desempenho das redes sociais" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {kpis.map((k, i) => (
            <Card key={i} className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div style={{ background: "#EEF4FB" }} className="w-9 h-9 rounded-lg flex items-center justify-center">
                  <k.icon size={16} style={{ color: COLORS.navy }} />
                </div>
                {k.up ? <TrendingUp size={14} style={{ color: COLORS.success }} /> : <TrendingDown size={14} style={{ color: COLORS.danger }} />}
              </div>
              <div style={{ color: COLORS.ink }} className="text-xl font-bold leading-none mb-1">{k.value}</div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-[#7C8D98]">{k.label}</span>
                <span style={{ color: k.up ? COLORS.success : COLORS.danger }} className="text-[11px] font-semibold">{k.delta}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <SectionTitle title="Crescimento de seguidores e alcance" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={igMonthly}>
              <defs>
                <linearGradient id="gFollowers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={COLORS.navy} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={COLORS.navy} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEF2F5" />
              <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#8CA0AC" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#8CA0AC" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E7EDF1", fontSize: 12 }} />
              <Area type="monotone" dataKey="followers" name="Seguidores" stroke={COLORS.navy} fill="url(#gFollowers)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <SectionTitle title="Tipo de conteúdo" />
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={contentSplit} dataKey="value" nameKey="name" innerRadius={50} outerRadius={78} paddingAngle={3}>
                {contentSplit.map((s, i) => <Cell key={i} fill={s.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E7EDF1", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {contentSplit.map((s, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs text-[#5B6B75]">
                <span style={{ background: s.color }} className="w-2 h-2 rounded-full" /> {s.name}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------- Instagram ---------------------------- */

function InstagramView() {
  const [note, setNote] = useState("Equipe: manter cadência de 3 Reels por semana em agosto — melhor performance de alcance.");
  return (
    <div className="space-y-6">
      <Card className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div style={{ background: `linear-gradient(135deg, ${COLORS.lumen}, ${COLORS.info})` }} className="w-12 h-12 rounded-2xl flex items-center justify-center">
            <InstaIcon size={22} className="text-white" />
          </div>
          <div>
            <div style={{ color: COLORS.ink }} className="font-bold">{client.instagram}</div>
            <div className="text-xs text-[#7C8D98]">Perfil conectado · atualizado hoje</div>
          </div>
        </div>
        <Pill bg="#E6F8EF" fg={COLORS.success} icon={TrendingUp}>+485 seguidores este mês</Pill>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.slice(0, 4).map((k, i) => (
          <Card key={i} className="p-4">
            <div style={{ color: COLORS.ink }} className="text-xl font-bold mb-1">{k.value}</div>
            <div className="text-xs text-[#7C8D98]">{k.label}</div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <SectionTitle title="Engajamento e alcance — últimos 6 meses" />
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={igMonthly}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEF2F5" />
            <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#8CA0AC" }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tick={{ fontSize: 12, fill: "#8CA0AC" }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: "#8CA0AC" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E7EDF1", fontSize: 12 }} />
            <Line yAxisId="left" type="monotone" dataKey="reach" name="Alcance" stroke={COLORS.info} strokeWidth={2.5} dot={{ r: 3 }} />
            <Line yAxisId="right" type="monotone" dataKey="eng" name="Engajamento %" stroke={COLORS.success} strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-5">
        <SectionTitle title="Melhores publicações do mês" />
        <div className="space-y-3">
          {topPosts.map((p, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-[#EEF2F5] hover:bg-[#FAFCFD] transition">
              <div className="flex items-center gap-3 min-w-0">
                <div style={{ background: "#F0F3F6" }} className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
                  {p.type === "Reel" ? <PlayCircle size={17} className="text-[#0A3A57]" /> : p.type === "Story" ? <CalendarDays size={17} className="text-[#0A3A57]" /> : <ImageIcon size={17} className="text-[#0A3A57]" />}
                </div>
                <div className="min-w-0">
                  <div style={{ color: COLORS.ink }} className="text-sm font-semibold truncate">{p.title}</div>
                  <div className="text-xs text-[#7C8D98]">{p.type}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-[#5B6B75] shrink-0">
                <span className="flex items-center gap-1"><Heart size={13} /> {p.likes.toLocaleString("pt-BR")}</span>
                <span className="hidden sm:flex items-center gap-1"><MessageCircle size={13} /> {p.comments}</span>
                <span className="hidden sm:flex items-center gap-1"><Share2 size={13} /> {p.shares}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <SectionTitle title="Observações da equipe" />
        <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3}
          className="w-full rounded-xl border border-[#E7EDF1] p-3 text-sm outline-none focus:border-[#0A3A57] resize-none" />
        <div className="text-[11px] text-[#8CA0AC] mt-2">Visível apenas para você e para a equipe da agência.</div>
      </Card>
    </div>
  );
}

/* ---------------------------- Calendar ---------------------------- */

function CalendarView() {
  const [month] = useState("Julho 2026");
  const daysInMonth = 31;
  const firstWeekday = 3; // Wed
  const cells = [...Array(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const [selected, setSelected] = useState(null);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <SectionTitle title={`Calendário de conteúdo — ${month}`} />
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-lg border border-[#E7EDF1] flex items-center justify-center text-[#5B6B75]"><ChevronLeft size={16} /></button>
          <button className="w-8 h-8 rounded-lg border border-[#E7EDF1] flex items-center justify-center text-[#5B6B75]"><ChevronRight size={16} /></button>
        </div>
      </div>

      <Card className="p-4 lg:p-6">
        <div className="grid grid-cols-7 gap-2 mb-2">
          {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((d) => (
            <div key={d} className="text-center text-[11px] font-bold text-[#8CA0AC] py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {cells.map((day, i) => {
            const items = day ? calendarDays[day] : null;
            return (
              <button
                key={i}
                disabled={!day}
                onClick={() => setSelected(day)}
                style={selected === day ? { borderColor: COLORS.navy } : {}}
                className={`aspect-square rounded-xl border p-1.5 text-left flex flex-col ${day ? "border-[#EEF2F5] hover:border-[#0A3A57] cursor-pointer" : "border-transparent"} transition`}
              >
                {day && <span className="text-xs font-semibold text-[#5B6B75]">{day}</span>}
                <div className="flex-1 flex flex-col gap-0.5 mt-1 overflow-hidden">
                  {items?.slice(0, 2).map((it, j) => (
                    <span key={j} style={{ background: typeStyle[it.type].bg, color: typeStyle[it.type].fg }} className="text-[9px] font-bold rounded px-1 py-0.5 truncate">
                      {it.type}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {selected && calendarDays[selected] ? (
        <Card className="p-5">
          <div className="text-sm font-bold text-[#0B2436] mb-3">Dia {selected} de Julho</div>
          <div className="space-y-2">
            {calendarDays[selected].map((it, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-[#EEF2F5]">
                <Pill bg={typeStyle[it.type].bg} fg={typeStyle[it.type].fg}>{it.type}</Pill>
                <span className="text-sm text-[#0B2436] font-medium">{it.title}</span>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <div className="flex flex-wrap gap-3 text-xs">
          {Object.entries(typeStyle).map(([k, v]) => (
            <div key={k} className="flex items-center gap-1.5"><span style={{ background: v.fg }} className="w-2 h-2 rounded-full" />{k}</div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------------------- Requests ---------------------------- */

function RequestsView() {
  const [reqs, setReqs] = useState(requestsSeed);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Média");

  const submit = () => {
    if (!title.trim()) return;
    setReqs([{ id: Date.now(), title, priority, status: "Em análise", date: new Date().toLocaleDateString("pt-BR") }, ...reqs]);
    setTitle(""); setDesc("");
  };

  return (
    <div className="grid lg:grid-cols-5 gap-5">
      <Card className="p-5 lg:col-span-2 h-fit">
        <SectionTitle title="Abrir nova solicitação" />
        <label className="text-xs font-semibold text-[#5B6B75] block mb-1.5">Título</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex: Ajustar cor da arte do post"
          className="w-full rounded-xl border border-[#E7EDF1] px-3 py-2.5 text-sm outline-none focus:border-[#0A3A57] mb-4" />

        <label className="text-xs font-semibold text-[#5B6B75] block mb-1.5">Descrição</label>
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={4} placeholder="Descreva com detalhes o que você precisa..."
          className="w-full rounded-xl border border-[#E7EDF1] px-3 py-2.5 text-sm outline-none focus:border-[#0A3A57] mb-4 resize-none" />

        <label className="text-xs font-semibold text-[#5B6B75] block mb-1.5">Prioridade</label>
        <div className="flex gap-2 mb-5">
          {["Baixa", "Média", "Alta"].map((p) => (
            <button key={p} onClick={() => setPriority(p)}
              style={priority === p ? { background: COLORS.navy, color: "#fff" } : { background: "#F0F3F6", color: "#5B6B75" }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition">{p}</button>
          ))}
        </div>

        <button onClick={submit} style={{ background: COLORS.navy }} className="w-full text-white rounded-xl py-2.5 font-semibold text-sm flex items-center justify-center gap-2 hover:brightness-110 transition">
          <Send size={15} /> Enviar solicitação
        </button>
      </Card>

      <div className="lg:col-span-3">
        <SectionTitle title="Minhas solicitações" />
        <div className="space-y-3">
          {reqs.map((r) => {
            const meta = statusMeta[r.status];
            return (
              <Card key={r.id} className="p-4 flex items-center justify-between gap-3 flex-wrap">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#0B2436]">{r.title}</div>
                  <div className="text-xs text-[#8CA0AC] mt-0.5">Prioridade {r.priority} · {r.date}</div>
                </div>
                <Pill bg={meta.bg} fg={meta.fg} icon={meta.icon}>{r.status}</Pill>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Files ---------------------------- */

function FilesView() {
  const cats = ["Todos", ...new Set(files.map((f) => f.cat))];
  const [active, setActive] = useState("Todos");
  const shown = active === "Todos" ? files : files.filter((f) => f.cat === active);

  return (
    <div className="space-y-5">
      <SectionTitle title="Central de arquivos" />
      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setActive(c)}
            style={active === c ? { background: COLORS.navy, color: "#fff" } : { background: "#F0F3F6", color: "#5B6B75" }}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition">{c}</button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {shown.map((f, i) => (
          <Card key={i} className="p-4 flex items-center gap-3">
            <div style={{ background: "#EEF4FB" }} className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
              <f.icon size={18} style={{ color: COLORS.navy }} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-[#0B2436] truncate">{f.name}</div>
              <div className="text-[11px] text-[#8CA0AC]">{f.cat} · {f.size}</div>
            </div>
            <button className="w-8 h-8 rounded-lg bg-[#F0F3F6] flex items-center justify-center text-[#0A3A57] shrink-0"><Download size={14} /></button>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------- Financial ---------------------------- */

function FinancialView() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="space-y-6">
      <Card style={{ background: `linear-gradient(120deg, ${COLORS.navy}, ${COLORS.navySoft})` }} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div style={{ color: "#8EAAB9" }} className="text-xs font-semibold mb-1">{client.plan}</div>
          <div className="text-white text-3xl font-bold" style={{ fontFamily: "Sora, sans-serif" }}>R$ 1.490,00<span className="text-sm font-medium text-[#8EAAB9]">/mês</span></div>
          <div className="text-[#BFD6E3] text-xs mt-1">Próximo vencimento em {client.dueDate}</div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className="bg-white/10 hover:bg-white/20 transition text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2"><Download size={14} /> Baixar boleto</button>
          <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }}
            style={{ background: COLORS.lumen, color: COLORS.navyDeep }} className="text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2">
            <Copy size={14} /> {copied ? "PIX copiado!" : "Copiar PIX"}
          </button>
          <button className="bg-white/10 hover:bg-white/20 transition text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2"><Upload size={14} /> Enviar comprovante</button>
        </div>
      </Card>

      <div>
        <SectionTitle title="Histórico de mensalidades — 2026" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {monthlyPayments.map((p, i) => {
            const meta = paymentMeta[p.status];
            return (
              <Card key={i} className="p-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#0B2436]">{p.month}</span>
                <Pill bg={meta.bg} fg={meta.fg} icon={meta.icon}>{p.status}</Pill>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Reports ---------------------------- */

function ReportsView() {
  return (
    <div className="space-y-6">
      <Card style={{ background: `linear-gradient(120deg, ${COLORS.navy}, ${COLORS.navySoft})` }} className="p-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <div style={{ color: "#8EAAB9" }} className="text-xs font-semibold mb-1">Relatório mensal</div>
          <div className="text-white text-xl font-bold" style={{ fontFamily: "Sora, sans-serif" }}>Julho de 2026</div>
        </div>
        <button style={{ background: COLORS.lumen, color: COLORS.navyDeep }} className="text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2">
          <Download size={14} /> Baixar PDF
        </button>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Seguidores ganhos", value: "+485", tone: COLORS.success },
          { label: "Alcance total", value: "46,2K", tone: COLORS.info },
          { label: "Engajamento médio", value: "5,1%", tone: COLORS.success },
          { label: "Publicações no mês", value: "64", tone: COLORS.navy },
        ].map((s, i) => (
          <Card key={i} className="p-4">
            <div style={{ color: s.tone }} className="text-2xl font-bold mb-1">{s.value}</div>
            <div className="text-xs text-[#7C8D98]">{s.label}</div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <SectionTitle title="Comparação com o mês anterior" />
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={[
            { m: "Junho", seguidores: 6205, alcance: 39750 },
            { m: "Julho", seguidores: 6690, alcance: 46200 },
          ]}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEF2F5" />
            <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#8CA0AC" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#8CA0AC" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E7EDF1", fontSize: 12 }} />
            <Bar dataKey="seguidores" name="Seguidores" fill={COLORS.navy} radius={[6, 6, 0, 0]} />
            <Bar dataKey="alcance" name="Alcance" fill={COLORS.lumen} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-5">
        <SectionTitle title="Melhores posts do período" />
        <div className="space-y-2">
          {topPosts.map((p, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-[#EEF2F5]">
              <div className="flex items-center gap-2">
                <Star size={14} style={{ color: COLORS.warning }} />
                <span className="text-sm font-medium text-[#0B2436]">{p.title}</span>
              </div>
              <span className="text-xs text-[#8CA0AC]">{p.likes.toLocaleString("pt-BR")} curtidas</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------------------------- Support ---------------------------- */

function SupportView() {
  const [messages, setMessages] = useState(chatSeed);
  const [text, setText] = useState("");
  const send = () => {
    if (!text.trim()) return;
    setMessages([...messages, { from: "client", text, time: "agora" }]);
    setText("");
  };
  return (
    <Card className="flex flex-col h-[70vh]">
      <div className="px-5 py-4 border-b border-[#EEF2F5] flex items-center gap-3">
        <div style={{ background: COLORS.navy }} className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs">AS</div>
        <div>
          <div className="text-sm font-bold text-[#0B2436]">Suporte Arcanjos Social Lumen</div>
          <div className="text-[11px] text-[#1FA971] flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#1FA971]" /> Online</div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-5 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === "client" ? "justify-end" : "justify-start"}`}>
            <div
              style={m.from === "client" ? { background: COLORS.navy, color: "#fff" } : { background: "#F0F3F6", color: "#0B2436" }}
              className="max-w-[75%] rounded-2xl px-4 py-2.5 text-sm"
            >
              {m.text}
              <div className={`text-[10px] mt-1 ${m.from === "client" ? "text-white/60" : "text-[#8CA0AC]"}`}>{m.time}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-[#EEF2F5] flex items-center gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Digite sua mensagem..." className="flex-1 rounded-xl border border-[#E7EDF1] px-4 py-2.5 text-sm outline-none focus:border-[#0A3A57]" />
        <button onClick={send} style={{ background: COLORS.navy }} className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"><Send size={16} /></button>
      </div>
    </Card>
  );
}

/* ---------------------------- Profile ---------------------------- */

function ProfileView() {
  const [form, setForm] = useState({
    name: client.contactName, company: client.company, phone: client.phone, email: client.email, instagram: client.instagram, password: "",
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <div className="grid lg:grid-cols-3 gap-5">
      <Card className="p-6 text-center h-fit">
        <div style={{ background: COLORS.navy }} className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold mb-3">CS</div>
        <div className="font-bold text-[#0B2436]">{form.name}</div>
        <div className="text-xs text-[#8CA0AC] mb-4">{form.company}</div>
        <button className="w-full border border-[#E7EDF1] rounded-xl py-2 text-xs font-semibold text-[#0A3A57] hover:bg-[#F6F8FA] transition flex items-center justify-center gap-2">
          <Upload size={13} /> Alterar foto
        </button>
      </Card>

      <Card className="p-6 lg:col-span-2">
        <SectionTitle title="Editar informações" />
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { k: "name", label: "Nome", icon: User },
            { k: "company", label: "Empresa", icon: Building2 },
            { k: "phone", label: "Telefone", icon: Phone },
            { k: "email", label: "E-mail", icon: Mail },
            { k: "instagram", label: "Instagram", icon: InstaIcon },
            { k: "password", label: "Nova senha", icon: Lock },
          ].map((f) => (
            <div key={f.k}>
              <label className="text-xs font-semibold text-[#5B6B75] block mb-1.5">{f.label}</label>
              <div className="relative">
                <f.icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8CA0AC]" />
                <input value={form[f.k]} onChange={set(f.k)} type={f.k === "password" ? "password" : "text"}
                  placeholder={f.k === "password" ? "••••••••" : ""}
                  className="w-full rounded-xl border border-[#E7EDF1] pl-9 pr-3 py-2.5 text-sm outline-none focus:border-[#0A3A57]" />
              </div>
            </div>
          ))}
        </div>
        <button style={{ background: COLORS.navy }} className="mt-6 text-white rounded-xl px-5 py-2.5 font-semibold text-sm hover:brightness-110 transition">
          Salvar alterações
        </button>
      </Card>
    </div>
  );
}

/* ---------------------------- Admin (lightweight) ---------------------------- */

function AdminView({ onBack }) {
  return (
    <div style={{ background: COLORS.paper }} className="min-h-screen">
      <style>{fontImport}</style>
      <div style={{ background: COLORS.navyDeep }} className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white font-bold" style={{ fontFamily: "Sora, sans-serif" }}>
          <Shield size={18} style={{ color: COLORS.lumen }} /> Área Administrativa
        </div>
        <button onClick={onBack} className="text-xs text-[#9FB6C6] hover:text-white flex items-center gap-1"><ChevronLeft size={14} /> Voltar ao portal</button>
      </div>

      <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Clientes ativos", value: "28", icon: Users },
            { label: "Solicitações abertas", value: "9", icon: ClipboardList },
            { label: "Faturamento do mês", value: "R$ 41.860", icon: DollarSign },
            { label: "Contratos a vencer", value: "3", icon: AlertCircle },
          ].map((s, i) => (
            <Card key={i} className="p-4">
              <s.icon size={16} style={{ color: COLORS.navy }} className="mb-2" />
              <div className="text-xl font-bold text-[#0B2436]">{s.value}</div>
              <div className="text-xs text-[#7C8D98]">{s.label}</div>
            </Card>
          ))}
        </div>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <SectionTitle title="Clientes" />
            <button style={{ background: COLORS.navy }} className="text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-2 h-fit">
              <Plus size={14} /> Cadastrar cliente
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase text-[#8CA0AC] border-b border-[#EEF2F5]">
                  <th className="py-2 pr-4 font-semibold">Empresa</th>
                  <th className="py-2 pr-4 font-semibold">Plano</th>
                  <th className="py-2 pr-4 font-semibold">Status</th>
                  <th className="py-2 pr-4 font-semibold">Vencimento</th>
                  <th className="py-2 pr-4 font-semibold">Responsável</th>
                  <th className="py-2 font-semibold text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {adminClients.map((c, i) => (
                  <tr key={i} className="border-b border-[#F3F6F8] last:border-0">
                    <td className="py-3 pr-4 font-semibold text-[#0B2436]">{c.name}</td>
                    <td className="py-3 pr-4 text-[#5B6B75]">{c.plan}</td>
                    <td className="py-3 pr-4">
                      <Pill bg={c.status === "Ativo" ? "#E6F8EF" : "#FDEAEA"} fg={c.status === "Ativo" ? COLORS.success : COLORS.danger}>{c.status}</Pill>
                    </td>
                    <td className="py-3 pr-4 text-[#5B6B75]">{c.due}</td>
                    <td className="py-3 pr-4 text-[#5B6B75]">{c.manager}</td>
                    <td className="py-3 text-right">
                      <button className="text-xs font-semibold text-[#0A3A57] hover:underline">Editar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="grid md:grid-cols-3 gap-4 text-xs text-[#8CA0AC]">
          <Card className="p-4">Menus adicionais: Planos, Financeiro, Mensagens, Relatórios, Arquivos, Instagram, Solicitações, Usuários e Configurações seguem o mesmo padrão visual desta tela.</Card>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Root ---------------------------- */

const titles = {
  dashboard: "Dashboard", instagram: "Instagram", calendar: "Calendário de Conteúdo",
  requests: "Solicitações", files: "Arquivos", financial: "Financeiro",
  reports: "Relatórios", support: "Suporte", profile: "Perfil",
};

export default function ArcanjosPortal() {
  const [stage, setStage] = useState("login"); // login | portal | admin
  const [view, setView] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const Content = useMemo(() => ({
    dashboard: DashboardView, instagram: InstagramView, calendar: CalendarView,
    requests: RequestsView, files: FilesView, financial: FinancialView,
    reports: ReportsView, support: SupportView, profile: ProfileView,
  }[view]), [view]);

  if (stage === "login") {
    return <LoginScreen onLogin={() => setStage("portal")} onAdminPeek={() => setStage("admin")} />;
  }
  if (stage === "admin") {
    return <AdminView onBack={() => setStage("login")} />;
  }

  return (
    <div style={{ background: COLORS.paper, fontFamily: "Inter, sans-serif" }} className="min-h-screen flex">
      <style>{fontImport}</style>
      <Sidebar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} onLogout={() => setStage("login")} />
      <div className="flex-1 min-w-0">
        <Topbar title={titles[view]} setMobileOpen={setMobileOpen} />
        <main className="p-5 lg:p-8">
          <Content />
        </main>
      </div>
    </div>
  );
}
