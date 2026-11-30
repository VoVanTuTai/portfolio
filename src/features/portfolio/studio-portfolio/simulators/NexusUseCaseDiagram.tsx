import { useState } from "react";
import { Building2, ShieldCheck, Store, Truck, UserRound, Webhook } from "lucide-react";
import type { Language } from "@/types";

interface NexusUseCaseDiagramProps {
  lang: Language;
}

type Copy = { vi: string; en: string };

const actors: Array<{
  id: string;
  label: Copy;
  role: Copy;
  channel: string;
  color: string;
  icon: typeof UserRound;
  actions: [Copy, Copy, Copy, Copy];
}> = [
  {
    id: "guest", label: { vi: "Khách hàng", en: "Customer" }, role: { vi: "Tra cứu & nhận hàng", en: "Track & receive" }, channel: "PUBLIC WEB", color: "#2563eb", icon: UserRound,
    actions: [
      { vi: "Tra cứu vận đơn", en: "Track parcel" }, { vi: "Xem hành trình · ETA", en: "Route · ETA" },
      { vi: "Nhận thông báo", en: "Get notification" }, { vi: "Hỗ trợ trực tuyến", en: "Request support" },
    ],
  },
  {
    id: "merchant", label: { vi: "Shop / Merchant", en: "Merchant" }, role: { vi: "Tạo đơn & đối soát", en: "Ship & reconcile" }, channel: "MERCHANT PORTAL", color: "#7c3aed", icon: Store,
    actions: [
      { vi: "Tạo · in vận đơn", en: "Create · print label" }, { vi: "Đặt lấy hàng", en: "Book pickup" },
      { vi: "Theo dõi COD", en: "Reconcile COD" }, { vi: "Quản lý đơn hàng", en: "Manage orders" },
    ],
  },
  {
    id: "courier", label: { vi: "Tài xế / Shipper", en: "Courier" }, role: { vi: "Quét & giao nhận", en: "Scan & deliver" }, channel: "MOBILE APP", color: "#0891b2", icon: Truck,
    actions: [
      { vi: "Nhận tuyến giao", en: "Accept route" }, { vi: "Quét nhận · trả", en: "Scan handoff" },
      { vi: "POD / OTP / COD", en: "POD / OTP / COD" }, { vi: "Cập nhật vị trí", en: "Update location" },
    ],
  },
  {
    id: "ops", label: { vi: "Điều hành Hub", en: "Hub Operations" }, role: { vi: "Phân loại & điều phối", en: "Sort & dispatch" }, channel: "OPS CONSOLE", color: "#059669", icon: Building2,
    actions: [
      { vi: "Nhập · xuất Hub", en: "Hub inbound · outbound" }, { vi: "Lập manifest", en: "Build manifest" },
      { vi: "Điều phối tuyến", en: "Dispatch linehaul" }, { vi: "Xử lý ngoại lệ", en: "Handle exception" },
    ],
  },
  {
    id: "admin", label: { vi: "Quản trị viên", en: "Administrator" }, role: { vi: "Kiểm soát nền tảng", en: "Control platform" }, channel: "ADMIN CONSOLE", color: "#ea580c", icon: ShieldCheck,
    actions: [
      { vi: "Người dùng · RBAC", en: "Users · RBAC" }, { vi: "Dữ liệu nền", en: "Master data" },
      { vi: "Bảng giá · SLA", en: "Pricing · SLA" }, { vi: "Báo cáo · audit", en: "Reports · audit" },
    ],
  },
  {
    id: "partner", label: { vi: "Đối tác API", en: "API Partner" }, role: { vi: "Tích hợp hệ thống", en: "Integrate systems" }, channel: "REST API", color: "#db2777", icon: Webhook,
    actions: [
      { vi: "Tạo đơn qua API", en: "Create shipment API" }, { vi: "Xác thực HMAC", en: "HMAC authentication" },
      { vi: "Nhận webhook", en: "Receive webhook" }, { vi: "Tracking API", en: "Tracking API" },
    ],
  },
];

const positions = [[425, 112], [662, 112], [425, 250], [662, 250]] as const;

export function NexusUseCaseDiagram({ lang }: NexusUseCaseDiagramProps) {
  const [activeId, setActiveId] = useState("merchant");
  const active = actors.find((actor) => actor.id === activeId) ?? actors[0];
  const ActiveIcon = active.icon;
  const t = (copy: Copy) => copy[lang];

  return (
    <section aria-label={lang === "vi" ? "Sơ đồ use case Nexus Express" : "Nexus Express use case diagram"} style={{ border: "1.5px solid #bfdbfe", borderRadius: 14, overflow: "hidden", background: "#fff" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", padding: "12px 16px", borderBottom: "1px solid #dbeafe", background: "linear-gradient(90deg,#f8fbff,#eff6ff)" }}>
        <div>
          <div style={{ color: "#1d4ed8", font: "850 10px var(--studio-font-mono,monospace)", letterSpacing: ".08em" }}>NEXUS · USE CASE MAP</div>
          <div style={{ color: "#64748b", fontSize: 11, fontWeight: 700, marginTop: 3 }}>{lang === "vi" ? "Chọn actor để xem tác vụ cốt lõi" : "Select an actor to view core actions"}</div>
        </div>
        <span style={{ color: "#15803d", font: "850 10px var(--studio-font-mono,monospace)" }}>6 ACTORS · 24 USE CASES</span>
      </header>

      <div style={{ padding: "12px clamp(12px,2vw,18px) 18px", background: "radial-gradient(circle at 72% 12%,#eff6ff 0,transparent 30%),#fff" }}>
        <nav aria-label={lang === "vi" ? "Chọn actor" : "Choose actor"} style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(94px,1fr))", gap: 7, overflowX: "auto", paddingBottom: 5 }}>
          {actors.map((actor) => {
            const Icon = actor.icon;
            const selected = actor.id === active.id;
            return (
              <button key={actor.id} type="button" onClick={() => setActiveId(actor.id)} style={{ minWidth: 94, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, border: `1.5px solid ${selected ? actor.color : "#dbeafe"}`, borderRadius: 9, padding: "8px 7px", background: selected ? `${actor.color}12` : "#fff", color: selected ? actor.color : "#475569", cursor: "pointer", fontSize: 10, fontWeight: 850, whiteSpace: "nowrap", boxShadow: selected ? `0 4px 10px ${actor.color}20` : "none" }}>
                <Icon size={14} /> {t(actor.label)}
              </button>
            );
          })}
        </nav>

        <svg viewBox="0 0 930 374" style={{ display: "block", width: "100%", minWidth: 650, marginTop: 5 }} role="img" aria-label={`${t(active.label)} use case diagram`}>
          <defs>
            <filter id="useCaseShadow" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#1e3a8a" floodOpacity=".14" /></filter>
            <linearGradient id="useCaseBoundary" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f8fbff" /><stop offset="1" stopColor="#eef6ff" /></linearGradient>
          </defs>

          <rect x="255" y="25" width="632" height="326" rx="20" fill="url(#useCaseBoundary)" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="7 6" />
          <text x="281" y="56" fill="#1d4ed8" fontFamily="var(--studio-font-mono,monospace)" fontWeight="850" fontSize="11" letterSpacing="1.2">NEXUS EXPRESS · OMS</text>
          <text x="281" y="76" fill="#64748b" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="700" fontSize="11">{lang === "vi" ? "Phạm vi chức năng" : "System boundary"}</text>

          <g transform="translate(128 159)" filter="url(#useCaseShadow)">
            <circle cx="0" cy="-44" r="22" fill="#fff" stroke={active.color} strokeWidth="3" />
            <path d="M0 -22 V39 M-38 -2 H38 M0 39 L-27 80 M0 39 L27 80" fill="none" stroke={active.color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <foreignObject x="-11" y="-55" width="22" height="22"><div style={{ display: "grid", placeItems: "center", height: 22, color: active.color }}><ActiveIcon size={17} /></div></foreignObject>
          </g>
          <text x="128" y="270" textAnchor="middle" fill="#0f172a" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="850" fontSize="16">{t(active.label)}</text>
          <text x="128" y="290" textAnchor="middle" fill={active.color} fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="750" fontSize="11">{t(active.role)}</text>
          <rect x="61" y="307" width="134" height="24" rx="12" fill={`${active.color}12`} stroke={`${active.color}55`} />
          <text x="128" y="323" textAnchor="middle" fill={active.color} fontFamily="var(--studio-font-mono,monospace)" fontWeight="850" fontSize="9" letterSpacing=".7">{active.channel}</text>

          {positions.map(([x, y], index) => {
            const [lineOne, lineTwo] = t(active.actions[index]).split(" · ");
            const fromY = index < 2 ? 144 : 222;
            return (
              <g key={t(active.actions[index])}>
                <path d={`M 185 192 C 260 ${fromY}, 290 ${y}, ${x - 82} ${y}`} fill="none" stroke={active.color} strokeWidth="2" opacity=".45" />
                <ellipse cx={x} cy={y} rx="105" ry="42" fill="#fff" stroke={active.color} strokeWidth="2" filter="url(#useCaseShadow)" />
                <circle cx={x - 75} cy={y} r="5" fill={active.color} opacity=".85" />
                <text x={x + 3} y={lineTwo ? y - 4 : y + 5} textAnchor="middle" fill="#0f172a" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="800" fontSize="13">{lineOne}</text>
                {lineTwo && <text x={x + 3} y={y + 15} textAnchor="middle" fill="#475569" fontFamily="var(--studio-font-sans,sans-serif)" fontWeight="700" fontSize="11">{lineTwo}</text>}
              </g>
            );
          })}
          <circle r="5" fill={active.color}><animateMotion dur="3.2s" repeatCount="indefinite" path="M 185 192 C 260 144, 290 112, 343 112" /></circle>
        </svg>
      </div>
    </section>
  );
}
