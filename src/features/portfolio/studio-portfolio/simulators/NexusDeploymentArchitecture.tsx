import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Language } from "@/types";

interface NexusDeploymentArchitectureProps { lang: Language; }

const SERVICES = [
  ["auth-service", ":3010 · auth_db"], ["masterdata-service", ":3001 · masterdata_db"], ["pricing-service", ":3012 · stateless"],
  ["shipment-service", ":3002 · shipment_db"], ["pickup-service", ":3003 · pickup_db"], ["dispatch-service", ":3004 · dispatch_db"],
  ["manifest-service", ":3005 · manifest_db"], ["scan-service", ":3006 · scan_db"], ["delivery-service", ":3007 · delivery_db"],
  ["payment-service", ":3011 · payment_db"], ["tracking-service", ":3008 · tracking_db"], ["reporting-service", ":3009 · reporting_db"],
] as const;

function Box({ x, y, width, height, title, detail, accent = "#111827", dashed = false }: { x: number; y: number; width: number; height: number; title: string; detail?: string; accent?: string; dashed?: boolean }) {
  return <g>
    <rect x={x + 5} y={y + 7} width={width} height={height} rx="5" fill={accent} opacity=".16" />
    <rect x={x} y={y} width={width} height={height} rx="5" fill="#fff" stroke={accent} strokeWidth="1.5" strokeDasharray={dashed ? "8 5" : undefined} filter="url(#deploymentShadow)" />
    <text x={x + 12} y={y + 22} fill={accent} fontFamily="Arial,Segoe UI,sans-serif" fontSize="13" fontWeight="800">{title}</text>
    {detail && <text x={x + 12} y={y + 43} fill="#475569" fontFamily="Arial,Segoe UI,sans-serif" fontSize="10.5">{detail}</text>}
  </g>;
}

export function NexusDeploymentArchitecture({ lang }: NexusDeploymentArchitectureProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const clientLabel = lang === "vi" ? "Client & đối tác" : "Clients & partners";
  return (
    <section style={{ overflow: "hidden", border: "1.5px solid #bfdbfe", borderRadius: 14, background: "#fff" }} aria-label="Nexus four-tier deployment architecture">
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "12px 16px", borderBottom: "1px solid #dbeafe", background: "linear-gradient(90deg,#f8fbff,#eff6ff)" }}>
        <div><span style={{ color: "#1d4ed8", font: "850 10px var(--studio-font-mono,monospace)", letterSpacing: ".09em" }}>NEXUS · DEPLOYMENT ARCHITECTURE</span><br /><strong style={{ fontSize: 13, color: "#0f172a" }}>{lang === "vi" ? "Mô hình triển khai 4 tầng" : "Four-tier deployment model"}</strong></div>
        <button type="button" onClick={() => setIsPlaying((value) => !value)} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 10px", border: "1px solid #bfdbfe", borderRadius: 8, color: "#1d4ed8", background: "#fff", cursor: "pointer", fontSize: 11, fontWeight: 800 }}>{isPlaying ? <Pause size={14} /> : <Play size={14} />} FLOW</button>
      </header>

      <div style={{ overflowX: "auto", padding: 14, background: "#f8fafc" }}>
        <svg viewBox="0 0 1120 1280" style={{ display: "block", width: "100%", minWidth: 760, background: "#fff" }} role="img" aria-label="Nexus deployment architecture: clients, BFF gateway, 12 microservices, integration and storage">
          <defs>
            <marker id="deploymentArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 9 5 L 0 9 Z" fill="#334155" /></marker>
            <filter id="deploymentShadow" x="-20%" y="-20%" width="150%" height="160%"><feDropShadow dx="3" dy="6" stdDeviation="3" floodColor="#0f172a" floodOpacity=".18" /></filter>
          </defs>

          <rect width="1120" height="1280" fill="#fff" />
          <g fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 6"><path d="M 30 185 H 1090 M 30 380 H 1090 M 30 810 H 1090 M 30 1015 H 1090" /></g>

          {/* Tier 1 — exact client grouping from the thesis deployment diagram */}
          <Box x={60} y={35} width={390} height={165} title="Web Clients (React / Vite)" />
          <g transform="translate(83,112)" stroke="#2563eb" fill="none" strokeWidth="2"><rect width="82" height="50" rx="4" /><path d="M 0 12 H 82 M 31 33 Q 41 22 51 33 M 7 50 H 75" /></g>
          <image href="https://cdn.simpleicons.org/react/61DAFB" x="178" y="66" width="25" height="25" /><image href="https://cdn.simpleicons.org/vite/646CFF" x="214" y="66" width="25" height="25" />
          <text x="182" y="118" fontFamily="Arial,Segoe UI,sans-serif" fontSize="11" fill="#0f172a">Ops Web :5173 · Hub / CSKH</text><text x="182" y="143" fontFamily="Arial,Segoe UI,sans-serif" fontSize="11" fill="#0f172a">Merchant :5174 · Admin :5175</text><text x="182" y="170" fontFamily="Arial,Segoe UI,sans-serif" fontSize="11" fill="#0f172a">Guest Tracking :5177</text>
          <Box x={505} y={35} width={320} height={165} title="Mobile Clients (React Native)" />
          <g transform="translate(526,106)" stroke="#2563eb" fill="none" strokeWidth="2"><rect width="43" height="76" rx="8" /><circle cx="21.5" cy="62" r="3" /><path d="M 14 12 H 29" /></g>
          <image href="https://cdn.simpleicons.org/react/61DAFB" x="594" y="65" width="25" height="25" /><text x="630" y="82" fill="#0f172a" fontFamily="Arial" fontSize="11.5" fontWeight="800">React Native</text>
          <text x="592" y="126" fontFamily="Arial,Segoe UI,sans-serif" fontSize="11" fill="#0f172a">Customer Mobile · đặt & theo dõi</text><text x="592" y="158" fontFamily="Arial,Segoe UI,sans-serif" fontSize="11" fill="#0f172a">Courier Mobile · scan & POD</text>
          <Box x={865} y={205} width={200} height={104} title="DT_COMMERCE" detail="Partner HMAC API · Status Webhook" />

          {/* Tier 2 — BFF */}
          <Box x={185} y={225} width={545} height={125} title="API Gateway BFF (:3000)" detail="NestJS · Opaque Token RBAC · Rate limit · REST / WS Hub · S3 presign" accent="#0f766e" />
          <image href="https://cdn.simpleicons.org/nestjs/E0234E" x="210" y="281" width="34" height="34" /><text x="252" y="303" fill="#e0234e" fontFamily="Arial" fontSize="16" fontWeight="800">NestJS</text><image href="https://cdn.simpleicons.org/prisma/2D3748" x="365" y="281" width="34" height="34" /><text x="406" y="303" fill="#0c344b" fontFamily="Arial" fontSize="14" fontWeight="800">Prisma</text><rect x="500" y="284" width="66" height="30" rx="7" fill="#eff6ff" stroke="#0284c7" /><text x="533" y="303" textAnchor="middle" fill="#0369a1" fontFamily="Arial" fontSize="10" fontWeight="800">REST API</text><rect x="578" y="284" width="62" height="30" rx="7" fill="#f0fdf4" stroke="#16a34a" /><text x="609" y="303" textAnchor="middle" fill="#15803d" fontFamily="Arial" fontSize="10" fontWeight="800">AUTH</text>

          {/* Tier 3 — services */}
          <rect x="44" y="428" width="702" height="336" rx="6" fill="#6366f1" opacity=".14" /><rect x="38" y="420" width="702" height="336" rx="6" fill="#fff" stroke="#6366f1" strokeWidth="2" strokeDasharray="9 5" filter="url(#deploymentShadow)" />
          <text x="54" y="445" fill="#3730a3" fontFamily="Arial,Segoe UI,sans-serif" fontSize="14" fontWeight="800">Backend Microservices · 12 independent services</text><text x="520" y="445" fill="#e0234e" fontFamily="Arial" fontSize="11" fontWeight="800">NestJS</text><text x="592" y="445" fill="#0c344b" fontFamily="Arial" fontSize="11" fontWeight="800">▲ Prisma</text>
          {SERVICES.map(([name, detail], index) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            const x = 58 + col * 220;
            const y = 468 + row * 63;
            return <g key={name}><rect x={x + 3} y={y + 4} width="202" height="48" rx="4" fill="#c7d2fe" opacity=".55" /><rect x={x} y={y} width="202" height="48" rx="4" fill="#fff" stroke="#cbd5e1" filter="url(#deploymentShadow)" /><text x={x + 101} y={y + 21} textAnchor="middle" fill="#0f172a" fontFamily="Arial,Segoe UI,sans-serif" fontSize="11" fontWeight="800">{name}</text><text x={x + 101} y={y + 37} textAnchor="middle" fill="#64748b" fontFamily="Arial,Segoe UI,sans-serif" fontSize="9.5">{detail}</text></g>;
          })}
          <Box x={830} y={420} width={250} height={185} title="chatbot-service (:3013)" detail="RAG · tools · SSE · policy/SOP answers" />
          <circle cx="865" cy="485" r="20" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" /><text x="895" y="490" fill="#1d4ed8" fontFamily="Arial" fontSize="12" fontWeight="800">AI / RAG assistant</text>
          <text x="850" y="545" fill="#475569" fontFamily="Arial" fontSize="10.5">Quarantined from core operations</text><text x="850" y="566" fill="#475569" fontFamily="Arial" fontSize="10.5">(reference diagram: separate AI view)</text>

          {/* Tier 3 integrations */}
          <Box x={40} y={835} width={215} height={110} title="SePay Payment" detail="VietQR động · COD Webhook" />
          <Box x={372} y={835} width={365} height={110} title="RabbitMQ · AMQP (:5672)" detail="domain.events · Outbox publish → CQRS consume" accent="#d97706" dashed />
          <g transform="translate(62,875)" fill="#111827"><rect width="28" height="28" rx="3" fill="none" stroke="#111827" strokeWidth="2" /><path d="M 6 7 h6 v6 h-6 z M 17 7 h6 v6 h-6 z M 6 18 h6 v6 h-6 z M 17 18 h6 v6 h-6 z" /></g><text x="102" y="894" fill="#111827" fontFamily="Arial" fontSize="13" fontWeight="900">SEPAY</text>
          <image href="https://cdn.simpleicons.org/rabbitmq/FF6600" x="394" y="872" width="34" height="34" /><text x="439" y="894" fill="#ff6600" fontFamily="Arial" fontSize="15" fontWeight="900">RabbitMQ</text>

          {/* Tier 4 — data & storage */}
          <rect x="121" y="1076" width="965" height="170" rx="6" fill="#0284c7" opacity=".13" /><rect x="115" y="1068" width="965" height="170" rx="6" fill="#fff" stroke="#0284c7" strokeWidth="2" strokeDasharray="9 5" filter="url(#deploymentShadow)" />
          <text x="136" y="1092" fill="#0369a1" fontFamily="Arial,Segoe UI,sans-serif" fontSize="14" fontWeight="800">Data & Storage Layer · PostgreSQL 16 · Redis 7 · MinIO S3 · Local Vector Store</text>
          <Box x={140} y={1110} width={220} height={100} title="PostgreSQL 16" detail="12 isolated DBs · Zero cross-DB joins" />
          <Box x={390} y={1110} width={180} height={100} title="Redis 7" detail="Pub/Sub · realtime chat sync" />
          <Box x={600} y={1110} width={190} height={100} title="MinIO S3" detail="POD · evidence · claims" />
          <Box x={820} y={1110} width={230} height={100} title="Local Vector Store" detail="RAG index · SOP & policy knowledge" />
          <image href="https://cdn.simpleicons.org/postgresql/4169E1" x="165" y="1168" width="34" height="34" /><text x="207" y="1190" fill="#336791" fontFamily="Arial" fontSize="12" fontWeight="800">PostgreSQL</text>
          <image href="https://cdn.simpleicons.org/redis/DC382D" x="413" y="1168" width="34" height="34" /><text x="455" y="1190" fill="#dc382d" fontFamily="Arial" fontSize="14" fontWeight="800">redis</text>
          <image href="https://cdn.simpleicons.org/minio/C72C48" x="621" y="1168" width="34" height="34" /><text x="663" y="1190" fill="#c72c48" fontFamily="Arial" fontSize="13" fontWeight="800">MinIO</text>
          <g transform="translate(842,1169)"><circle cx="14" cy="14" r="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" /><path d="M 23 23 L 33 33" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" /><text x="43" y="20" fill="#2563eb" fontFamily="Arial" fontSize="12" fontWeight="800">VECTOR / RAG</text></g>

          {/* Deployment links */}
          <g fill="none" stroke="#334155" strokeWidth="1.5" markerEnd="url(#deploymentArrow)">
            <path d="M 255 200 V 225" /><path d="M 665 200 V 225" /><path d="M 865 257 H 730" />
            <path d="M 455 350 V 420" /><path d="M 710 350 V 396 H 955 V 420" strokeDasharray="5 4" />
            <path d="M 165 756 V 835" markerStart="url(#deploymentArrow)" /><path d="M 470 756 V 835" strokeDasharray="5 4" /><path d="M 648 835 V 756" strokeDasharray="5 4" />
            <path d="M 314 756 V 1110" /><path d="M 565 945 V 1110" strokeDasharray="5 4" /><path d="M 695 945 V 1110" strokeDasharray="5 4" /><path d="M 955 605 V 1028 H 935 V 1110" strokeDasharray="5 4" />
          </g>
          {isPlaying && <g>{[
            ["M 255 200 V 225", "#0ea5e9", "2.0s"], ["M 665 200 V 225", "#0ea5e9", "2.3s"], ["M 865 257 H 730", "#7c3aed", "1.8s"],
            ["M 455 350 V 420", "#2563eb", "1.9s"], ["M 470 756 V 835", "#f97316", "2.4s"], ["M 648 835 V 756", "#f59e0b", "2.2s"],
            ["M 314 756 V 1110", "#336791", "3.1s"], ["M 565 945 V 1110", "#dc382d", "2.6s"], ["M 695 945 V 1110", "#c72c48", "2.8s"], ["M 955 605 V 1028 H 935 V 1110", "#2563eb", "3.5s"],
          ].map(([path, color, duration], index) => <circle key={index} r="5" fill={color} stroke="#fff" strokeWidth="1.5"><animateMotion path={path} dur={duration} begin={`${index * .19}s`} repeatCount="indefinite" /></circle>)}</g>}
          <g fontFamily="Arial,Segoe UI,sans-serif" fontSize="10" fontWeight="800" fill="#475569"><text x="263" y="198">HTTPS / WSS</text><text x="758" y="247">Partner HMAC</text><text x="465" y="387">REST + WS proxy</text><text x="179" y="800">VietQR / COD</text><text x="483" y="800">Publish</text><text x="326" y="938">Prisma SQL (11 DBs)</text></g>
          <text x="55" y="20" fill="#64748b" fontFamily="Arial,Segoe UI,sans-serif" fontSize="10" fontWeight="800" letterSpacing="1.5">TIER 1 · {clientLabel.toUpperCase()}</text>
          <text x="55" y="205" fill="#64748b" fontFamily="Arial,Segoe UI,sans-serif" fontSize="10" fontWeight="800" letterSpacing="1.5">TIER 2 · EDGE / BFF</text>
          <text x="55" y="398" fill="#64748b" fontFamily="Arial,Segoe UI,sans-serif" fontSize="10" fontWeight="800" letterSpacing="1.5">TIER 3 · DOMAIN SERVICES & EVENTS</text>
          <text x="55" y="1045" fill="#64748b" fontFamily="Arial,Segoe UI,sans-serif" fontSize="10" fontWeight="800" letterSpacing="1.5">TIER 4 · PERSISTENCE</text>
        </svg>
      </div>
    </section>
  );
}
