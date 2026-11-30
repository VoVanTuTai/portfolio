import { useEffect, useState } from "react";
import type { Language } from "@/types";
import type { TheoryConcept } from "@/data/theory-concepts.data";
import {
  BA_PALETTES,
  BaDiagramFrame,
  BaSelector,
  BaSvgDefs,
  makeBaConcept,
} from "./BaVisualFrame";

export type BaSpecializedVariant =
  | "elicitation"
  | "backlog"
  | "usecase"
  | "sequence"
  | "modeling"
  | "overview";

interface Props {
  lang: Language;
  variant: BaSpecializedVariant;
  onSelectConcept?: (concept: TheoryConcept) => void;
}

type NodeCopy = [label: string, meta: string, narrative: string, knowledge: string, practice: string, artifact: string];
interface LessonNode { id: string; vi: NodeCopy; en: NodeCopy }
interface LessonConfig {
  title: string;
  subtitle: { vi: string; en: string };
  standard: string;
  principle: { vi: string; en: string };
  evidence: string;
  nodes: LessonNode[];
}

const configs: Record<BaSpecializedVariant, LessonConfig> = {
  elicitation: {
    title: "ELICITATION · COD CASE WORKSHOP",
    subtitle: { vi: "Ca Nexus: đơn đã giao nhưng chưa đủ bằng chứng để kế toán đối soát COD.", en: "Nexus case: a delivered parcel lacks sufficient evidence for COD reconciliation." },
    standard: "BABOK v3 · Elicitation & Collaboration",
    principle: { vi: "Lời kể → Bằng chứng → Xung đột → Quyết định", en: "Statement → Evidence → Conflict → Decision" },
    evidence: "Interview · Shadowing · Event Log · Decision Log",
    nodes: [
      { id:"ops", vi:["Trưởng Hub","PAIN","Đơn đã ở trạng thái Delivered nhưng chưa xuất hiện trong danh sách chờ đối soát COD.","Stakeholder authority · operational goal","Phỏng vấn theo timeline từ lúc scan đến lúc bàn giao chứng từ.","Quote + RACI"], en:["Hub Lead","PAIN","The parcel is Delivered but absent from the pending COD reconciliation list.","Stakeholder authority · operational goal","Interview against the timeline from scan to evidence handoff.","Quote + RACI"] },
      { id:"courier", vi:["Bưu tá","HANDOFF","Scan Delivered có thể được gửi lại sau khi thiết bị trở lại trực tuyến.","Frontline actor · contextual inquiry","Shadow thao tác scan, offline queue và retry tại hiện trường.","As-Is Handoff"], en:["Courier","HANDOFF","A Delivered scan may be retried after the device reconnects.","Frontline actor · contextual inquiry","Shadow scan, offline queue and retry behaviour in context.","As-Is Handoff"] },
      { id:"finance", vi:["Kế toán COD","CONTROL","Kế toán không thể chốt khi thiếu bằng chứng scan và dấu vết người thực hiện.","Control stakeholder · business rule","Walkthrough checklist đối soát và điều kiện khóa sổ.","Control Rules"], en:["COD Finance","CONTROL","Finance cannot close reconciliation without scan evidence and actor audit.","Control stakeholder · business rule","Walk through reconciliation and closing controls.","Control Rules"] },
      { id:"logs", vi:["Log hệ thống","EVIDENCE","Timeline kỹ thuật cho biết sự kiện nào đến trễ, lặp lại hoặc sai thứ tự.","System evidence · event chronology","Đối chiếu correlation ID, idempotency key và audit trail.","Evidence Matrix"], en:["System Log","EVIDENCE","The technical timeline reveals late, repeated or out-of-order events.","System evidence · event chronology","Compare correlation IDs, idempotency keys and audit trails.","Evidence Matrix"] },
      { id:"confirm", vi:["Yêu cầu chốt","READY","Mỗi Delivered hợp lệ phải tạo đúng một khoản COD chờ đối soát, kèm bằng chứng scan và audit.","Validated requirement · acceptance criteria","Playback với Hub và Finance; ghi owner, guard và exception bằng Gherkin.","FR-COD-01 + GWT"], en:["Validated Need","READY","Each valid Delivered event creates exactly one reconcilable COD item with scan evidence and audit.","Validated requirement · acceptance criteria","Playback with Hub and Finance; record owner, guard and exceptions in Gherkin.","FR-COD-01 + GWT"] },
    ],
  },
  backlog: {
    title: "BACKLOG · TRACEABILITY LADDER",
    subtitle: { vi: "Từ mục tiêu kinh doanh đến Acceptance Criteria có thể kiểm thử.", en: "From business objective to testable acceptance criteria." },
    standard: "Agile · INVEST · Gherkin · MoSCoW",
    principle: { vi: "Value → Decompose → Prioritize → Refine → Verify", en: "Value → Decompose → Prioritize → Refine → Verify" },
    evidence: "Goal · Epic · Story · AC · RTM",
    nodes: [
      { id:"goal", vi:["Mục tiêu","WHY","Neo backlog vào outcome thay vì danh sách chức năng.","Outcome hypothesis · KPI tree","Viết problem statement và success condition.","Product Goal"], en:["Goal","WHY","Anchor the backlog in outcomes rather than a feature list.","Outcome hypothesis · KPI tree","Write a problem statement and success condition.","Product Goal"] },
      { id:"epic", vi:["Epic","SCOPE","Khoanh vùng năng lực lớn và ranh giới sản phẩm.","Capability decomposition","Tách theo value stream, không tách theo tầng kỹ thuật.","Epic Map"], en:["Epic","SCOPE","Bound major capabilities and product scope.","Capability decomposition","Split by value stream, not technical layer.","Epic Map"] },
      { id:"story", vi:["User Story","INVEST","Biểu đạt giá trị theo góc nhìn người dùng và đủ nhỏ để giao.","INVEST quality criteria","As a… I want… so that…; kiểm tra DoR.","Refined Story"], en:["User Story","INVEST","Express user value in a small, deliverable slice.","INVEST quality criteria","Use As a… I want… so that… and check DoR.","Refined Story"] },
      { id:"priority", vi:["Ưu tiên","MoSCoW","Xếp hạng theo giá trị, rủi ro, phụ thuộc và năng lực đội.","MoSCoW · WSJF · dependency","Ghi rationale và người ra quyết định.","Prioritized Backlog"], en:["Prioritize","MoSCoW","Rank by value, risk, dependency and team capacity.","MoSCoW · WSJF · dependency","Record rationale and decision owner.","Prioritized Backlog"] },
      { id:"ac", vi:["Nghiệm thu","GWT","Biến yêu cầu thành hành vi quan sát và kiểm thử được.","Gherkin · Example Mapping","Given–When–Then cho happy path và exception.","Acceptance Criteria"], en:["Accept","GWT","Turn requirements into observable, testable behaviour.","Gherkin · Example Mapping","Cover happy paths and exceptions with Given–When–Then.","Acceptance Criteria"] },
    ],
  },
  usecase: {
    title: "USE CASE · UC-COD-01 SYSTEM CONTRACT",
    subtitle: { vi: "Điểm đầu của traceability: mục tiêu bưu tá, include/extend và Fully Dressed.", en: "Traceability starts with the courier goal, include/extend and Fully Dressed specification." },
    standard: "OMG UML 2.5.1 · Cockburn Fully Dressed",
    principle: { vi: "Mục tiêu actor · Black-box system behaviour", en: "Actor goal · Black-box system behaviour" },
    evidence: "MSS · Extension · Pre/Post-condition",
    nodes: [
      { id:"confirm", vi:["Xác nhận giao","PRIMARY","Bưu tá xác nhận bưu kiện đã giao kèm bằng chứng hợp lệ.","Primary actor goal · black-box behaviour","Đặc tả MSS, pre/post-condition và business guarantee.","UC-COD-01 Fully Dressed"], en:["Confirm delivery","PRIMARY","Courier confirms that a parcel was delivered with valid evidence.","Primary actor goal · black-box behaviour","Specify MSS, pre/post-conditions and business guarantee.","UC-COD-01 Fully Dressed"] },
      { id:"proof", vi:["Kiểm tra bằng chứng","INCLUDE","UC-COD-01 luôn cần xác minh bằng chứng giao trước khi thành công.","«include» mandatory reused behaviour","Kiểm tra actor, timestamp, location và integrity hash.","UC-COD-02 Verify Proof"], en:["Verify proof","INCLUDE","UC-COD-01 always verifies delivery evidence before success.","«include» mandatory reused behaviour","Check actor, timestamp, location and integrity hash.","UC-COD-02 Verify Proof"] },
      { id:"result", vi:["Nhận kết quả","COURIER","Bưu tá nhận confirmation hoặc lý do từ chối có thể xử lý.","Observable post-condition","Hiển thị outcome nhất quán khi request được retry.","Post-condition Contract"], en:["Receive result","COURIER","Courier receives a confirmation or an actionable rejection reason.","Observable post-condition","Show a consistent outcome when the request is retried.","Post-condition Contract"] },
      { id:"reconcile", vi:["Đối soát COD","FINANCE","Kế toán truy vấn khoản COD phát sinh từ lần giao hợp lệ.","Secondary actor goal · related use case","Trace từ CODReceivable về Parcel và DeliveryProof.","UC-COD-03 Reconcile"], en:["Reconcile COD","FINANCE","Finance queries the COD item created from a valid delivery.","Secondary actor goal · related use case","Trace CODReceivable back to Parcel and DeliveryProof.","UC-COD-03 Reconcile"] },
      { id:"exception", vi:["Bằng chứng lỗi","EXTEND","Chỉ kích hoạt khi proof thiếu, không toàn vẹn hoặc actor không hợp lệ.","«extend» conditional behaviour","Gắn extension point InvalidProof và guard rõ ràng.","UC-COD-01a Extension"], en:["Invalid proof","EXTEND","Activated only when proof is missing, invalid or owned by the wrong actor.","«extend» conditional behaviour","Attach an InvalidProof extension point with an explicit guard.","UC-COD-01a Extension"] },
    ],
  },
  sequence: {
    title: "SEQUENCE · UC-COD-01 BCE REALIZATION",
    subtitle: { vi: "Cùng use case với Activity: Actor chỉ gọi Boundary; Control điều phối Entity.", en: "The same Activity use case: Actor calls Boundary; Control orchestrates Entities." },
    standard: "OMG UML 2.5.1 · BCE Analysis Realization",
    principle: { vi: "Actor → Boundary → Control → Entity", en: "Actor → Boundary → Control → Entity" },
    evidence: "M1–M7 · activation · alt guard · return message",
    nodes: [
      { id:"courier", vi:["Bưu tá","ACTOR","Tác nhân chỉ tương tác qua DeliveryScreen, không gọi Control hay Entity trực tiếp.","External actor · use-case initiator","Gửi bằng chứng giao và nhận confirmation.","UC-COD-01 Actor"], en:["Courier","ACTOR","The actor interacts only through DeliveryScreen, never directly with Control or Entity.","External actor · use-case initiator","Send delivery proof and receive confirmation.","UC-COD-01 Actor"] },
      { id:"screen", vi:["DeliveryScreen","«boundary»","Biên chuyển thao tác UI thành DeliveryCommand và trình bày kết quả.","BCE Boundary · interface contract","Không đặt invariant nghiệp vụ trong UI boundary.","DeliveryCommand DTO"], en:["DeliveryScreen","«boundary»","Transforms UI interaction into DeliveryCommand and presents the result.","BCE Boundary · interface contract","Keep business invariants out of the UI boundary.","DeliveryCommand DTO"] },
      { id:"control", vi:["DeliveryControl","«control»","Một control sở hữu trình tự của UC-COD-01 và các guard của nhánh alt.","BCE Control · use-case coordinator","Điều phối idempotency, Parcel transition và COD creation.","Application Control"], en:["DeliveryControl","«control»","One control owns the UC-COD-01 sequence and alt guards.","BCE Control · use-case coordinator","Coordinate idempotency, Parcel transition and COD creation.","Application Control"] },
      { id:"parcel", vi:["Parcel","«entity»","Aggregate giữ invariant trạng thái giao hàng và tham chiếu DeliveryProof.","BCE Entity · domain aggregate","Chỉ cho phép transition hợp lệ sang Delivered.","Parcel Aggregate"], en:["Parcel","«entity»","Aggregate owns delivery-state invariants and DeliveryProof reference.","BCE Entity · domain aggregate","Allow only valid transition to Delivered.","Parcel Aggregate"] },
      { id:"cod", vi:["CODReceivable","«entity»","Entity tài chính được tạo đúng một lần từ Delivered hợp lệ.","BCE Entity · financial state","Ràng buộc unique theo parcel và lưu audit source.","CODReceivable Entity"], en:["CODReceivable","«entity»","Financial entity is created exactly once from a valid Delivered transition.","BCE Entity · financial state","Enforce uniqueness by parcel and retain audit source.","CODReceivable Entity"] },
    ],
  },
  modeling: {
    title: "BA MODELING · SIX-VIEW BLUEPRINT",
    subtitle: { vi: "Sáu góc nhìn bổ sung nhau để đi từ mục tiêu đến dữ liệu và giao tiếp kỹ thuật.", en: "Six complementary views connect objectives to process, data and technical interaction." },
    standard: "BABOK · BPMN 2.0 · UML 2.5 · DDD · Codd",
    principle: { vi: "Mỗi mô hình trả lời một câu hỏi, liên kết bằng traceability.", en: "Each model answers one question and connects through traceability." },
    evidence: "Why · Who · Flow · Interaction · Domain · Data",
    nodes: [
      { id:"why", vi:["Business Goal","WHY","Mục tiêu và chỉ số xác định lý do thay đổi.","Strategy analysis · outcome","Nối KPI với requirement nguồn.","Goal Model"], en:["Business Goal","WHY","Objectives and measures define why change is needed.","Strategy analysis · outcome","Trace KPIs to source requirements.","Goal Model"] },
      { id:"who", vi:["Use Case","WHO","Actor và mục tiêu mô tả ranh giới dịch vụ hệ thống.","UML use case · black box","Đặc tả MSS và extension.","Use Case Model"], en:["Use Case","WHO","Actors and goals describe the system service boundary.","UML use case · black box","Specify MSS and extensions.","Use Case Model"] },
      { id:"flow", vi:["Activity","HOW","Luồng token chỉ ra handoff, decision và concurrency.","UML activity · BPMN","Gắn owner cho từng partition.","Process Model"], en:["Activity","HOW","Token flow exposes handoffs, decisions and concurrency.","UML activity · BPMN","Assign owners to every partition.","Process Model"] },
      { id:"time", vi:["Sequence","WHEN","Thứ tự message làm rõ trách nhiệm runtime.","UML interaction","Mô hình happy path và alt failure.","Sequence Model"], en:["Sequence","WHEN","Message order clarifies runtime responsibility.","UML interaction","Model happy paths and alt failures.","Sequence Model"] },
      { id:"domain", vi:["DDD","MEANING","Ngôn ngữ chung và biên domain giảm coupling.","Bounded context · context map","Định nghĩa aggregate và event.","Domain Model"], en:["DDD","MEANING","Ubiquitous language and domain boundaries reduce coupling.","Bounded context · context map","Define aggregates and events.","Domain Model"] },
      { id:"data", vi:["ERD","DATA","Khóa và ràng buộc bảo vệ tính toàn vẹn dữ liệu.","Relational model · 3NF","Kiểm tra functional dependency.","Logical Data Model"], en:["ERD","DATA","Keys and constraints protect data integrity.","Relational model · 3NF","Check functional dependencies.","Logical Data Model"] },
    ],
  },
  overview: {
    title: "BA PRACTICE · KNOWLEDGE TO DELIVERY",
    subtitle: { vi: "Kết nối tư duy phân tích, mô hình hóa, giao tiếp và governance trong một vòng lặp.", en: "Connect analysis, modeling, communication and governance in one delivery loop." },
    standard: "IIBA BABOK v3 · Agile Extension",
    principle: { vi: "Need → Model → Align → Validate → Learn", en: "Need → Model → Align → Validate → Learn" },
    evidence: "Decision Log · RTM · Prototype · UAT",
    nodes: [
      { id:"need", vi:["Discover","NEED","Tìm vấn đề thật và giá trị cần đạt.","Elicitation · root cause","Interview, observation và data review.","Problem Statement"], en:["Discover","NEED","Find the real problem and desired value.","Elicitation · root cause","Interview, observe and review data.","Problem Statement"] },
      { id:"model", vi:["Model","CLARITY","Trừu tượng hóa quy trình, miền và dữ liệu.","Visual modeling · abstraction","Chọn đúng notation cho câu hỏi.","Model Set"], en:["Model","CLARITY","Abstract process, domain and data.","Visual modeling · abstraction","Choose the right notation for the question.","Model Set"] },
      { id:"align", vi:["Align","DECIDE","Tạo hiểu biết chung và ghi lại quyết định.","Facilitation · negotiation","Playback, trade-off và decision log.","Approved Scope"], en:["Align","DECIDE","Create shared understanding and record decisions.","Facilitation · negotiation","Playback, trade-offs and decision logs.","Approved Scope"] },
      { id:"validate", vi:["Validate","UAT","Chứng minh giải pháp đúng nhu cầu và tạo giá trị.","Verification · validation","RTM, scenario test và UAT sign-off.","UAT Evidence"], en:["Validate","UAT","Prove the solution meets needs and creates value.","Verification · validation","Use RTM, scenario tests and UAT sign-off.","UAT Evidence"] },
      { id:"learn", vi:["Improve","LOOP","Đo phản hồi và cập nhật backlog có kiểm soát.","Change control · feedback loop","Impact analysis trước khi re-baseline.","Change Record"], en:["Improve","LOOP","Measure feedback and update the backlog with control.","Change control · feedback loop","Run impact analysis before re-baselining.","Change Record"] },
    ],
  },
};

function Card({ x, y, width=128, label, meta, active, color, onClick }: { x:number; y:number; width?:number; label:string; meta:string; active:boolean; color:string; onClick:()=>void }) {
  return <g transform={`translate(${x} ${active ? y - 5 : y})`} onClick={onClick} style={{cursor:"pointer"}} filter="url(#baSharedShadow)">
    {active && <rect x="-6" y="-6" width={width+12} height="68" rx="12" fill={color} opacity=".12" />}
    <rect width={width} height="56" rx="9" fill="#fff" stroke={active ? color : "#284b70"} strokeWidth={active ? 2.6 : 1.6}/>
    <rect width={width} height="8" rx="7" fill={color}/>
    <text x={width/2} y="30" textAnchor="middle" fill="#173b63" fontWeight="900" fontSize="10.5">{label}</text>
    <text x={width/2} y="46" textAnchor="middle" fill={color} fontFamily="var(--studio-font-mono,monospace)" fontWeight="850" fontSize="7.5">{meta}</text>
  </g>;
}

function FlowDiagram({ config, lang, active, playing, onSelect }: {config:LessonConfig;lang:Language;active:number;playing:boolean;onSelect:(index:number)=>void}) {
  const count=config.nodes.length; const step=760/(count-1); const path=config.nodes.map((_,i)=>`${i?"L":"M"}${70+i*step} ${i%2?115:215}`).join("");
  return <svg viewBox="0 0 900 330" style={{display:"block",width:"100%"}}><BaSvgDefs/><defs><marker id="baFlowArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#7c3aed"/></marker></defs><path d="M450 12L890 165L450 318L10 165Z" fill="url(#baSharedGrid)" stroke="#d7e5f2"/><path d={path} fill="none" stroke="#315779" strokeWidth="2.5" strokeDasharray="7 7"/>
    {config.nodes.map((node,i)=><Card key={node.id} x={10+i*step} y={(i%2?87:187)} width={120} label={node[lang][0]} meta={node[lang][1]} active={active===i} color={BA_PALETTES[i%BA_PALETTES.length].accent} onClick={()=>onSelect(i)}/>)}
    {playing&&<circle r="7" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" filter="url(#baSharedGlow)"><animateMotion dur="5s" repeatCount="indefinite" path={path}/></circle>}
    <path d="M742 255C620 314 290 314 158 251" fill="none" stroke="#7c3aed" strokeWidth="1.6" strokeDasharray="4 6" markerEnd="url(#baFlowArrow)"/><text x="450" y="307" textAnchor="middle" fill="#7c3aed" fontFamily="var(--studio-font-mono,monospace)" fontWeight="800" fontSize="8">FEEDBACK · TRACEABILITY · CHANGE CONTROL</text>
  </svg>;
}

function ElicitationDiagram({config,lang,active,playing,onSelect}:{config:LessonConfig;lang:Language;active:number;playing:boolean;onSelect:(i:number)=>void}) {
  const sourceY=[76,140,204,268];
  const paths=sourceY.map(y=>`M170 ${y+21}C205 ${y+21} 208 ${82+(y-76)*.55} 240 ${82+(y-76)*.55}`);
  const evidence = lang === "vi"
    ? [["FACT","Có Delivered scan + actor"],["GAP","Finance chưa thấy COD item"],["RISK","Offline retry / sai thứ tự"],["QUESTION","Nguồn trạng thái chuẩn?"]]
    : [["FACT","Delivered scan + actor exists"],["GAP","Finance cannot see COD item"],["RISK","Offline retry / event order"],["QUESTION","Authoritative state source?"]];
  return <svg viewBox="0 0 900 380" style={{display:"block",width:"100%"}}><BaSvgDefs/>
    <defs><marker id="baArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#315779"/></marker></defs>
    <rect x="16" y="14" width="868" height="43" rx="11" fill="#eef6ff" stroke="#9bbbd8"/><text x="34" y="32" fill="#2563eb" fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="8">CASE FILE · COD RECONCILIATION</text><text x="34" y="47" fill="#173b63" fontWeight="850" fontSize="10.5">{lang==="vi"?"Đơn đã giao → thiếu bằng chứng → chưa thể đối soát":"Delivered → evidence gap → reconciliation blocked"}</text><rect x="730" y="25" width="132" height="22" rx="11" fill="#fff" stroke="#2563eb"/><text x="796" y="39" textAnchor="middle" fill="#2563eb" fontWeight="900" fontSize="8">REAL WORKSHOP</text>

    <rect x="16" y="67" width="174" height="285" rx="14" fill="#f7fbff" stroke="#b8cee5"/><text x="103" y="341" textAnchor="middle" fill="#6b7e93" fontFamily="var(--studio-font-mono,monospace)" fontWeight="850" fontSize="7.5">PEOPLE + SYSTEM EVIDENCE</text>
    {config.nodes.slice(0,4).map((n,i)=><Card key={n.id} x={34} y={sourceY[i]} width={136} label={n[lang][0]} meta={n[lang][1]} active={active===i} color={BA_PALETTES[i].accent} onClick={()=>onSelect(i)}/>)}
    {paths.map((d,i)=><path key={d} d={d} fill="none" stroke={BA_PALETTES[i].accent} strokeWidth={active===i?3:1.4} strokeDasharray="5 5"/>)}

    <g filter="url(#baSharedShadow)"><rect x="230" y="67" width="285" height="285" rx="14" fill="#fff" stroke="#284b70" strokeWidth="1.8"/><rect x="230" y="67" width="285" height="37" rx="14" fill="#eaf3ff"/><text x="247" y="84" fill="#173b63" fontWeight="900" fontSize="10">BA EVIDENCE BOARD</text><text x="247" y="97" fill="#526b82" fontSize="7.5" fontWeight="750">QUOTE ≠ FACT · ASSUMPTION MUST BE TESTED</text></g>
    {evidence.map(([tag,text],i)=><g key={tag} onClick={()=>onSelect(i)} style={{cursor:"pointer"}}><rect x="247" y={117+i*51} width="251" height="39" rx="8" fill={active===i?BA_PALETTES[i].top:"#fbfdff"} stroke={active===i?BA_PALETTES[i].accent:"#c9d9e8"} strokeWidth={active===i?2:1}/><rect x="256" y={126+i*51} width="54" height="20" rx="10" fill={BA_PALETTES[i].accent}/><text x="283" y={140+i*51} textAnchor="middle" fill="#fff" fontWeight="900" fontSize="7">{tag}</text><text x="321" y={140+i*51} fill="#284b70" fontWeight="800" fontSize="8.5">{text}</text></g>)}

    <path d="M515 190H548" stroke="#315779" strokeWidth="2.5" markerEnd="url(#baArrow)"/>
    <g filter="url(#baSharedShadow)"><rect x="560" y="67" width="324" height="285" rx="14" fill="#fbfdff" stroke="#284b70" strokeWidth="1.8"/><rect x="560" y="67" width="324" height="37" rx="14" fill="#ecf9ef"/><text x="577" y="90" fill="#173b63" fontWeight="900" fontSize="10">JAD DECISION → REQUIREMENT PACK</text></g>
    <g><rect x="577" y="119" width="290" height="64" rx="9" fill="#fff" stroke="#059669"/><text x="591" y="137" fill="#059669" fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="7.5">DECISION · SOURCE OF TRUTH</text><text x="591" y="153" fill="#284b70" fontWeight="800" fontSize="8.5">{lang==="vi"?"Delivered hợp lệ + audit là trigger COD":"Valid Delivered + audit triggers COD"}</text><text x="591" y="169" fill="#6b7e93" fontSize="7.5">OWNER · Hub Ops + COD Finance</text></g>
    <g onClick={()=>onSelect(4)} style={{cursor:"pointer"}} filter="url(#baSharedShadow)"><rect x="577" y="198" width="290" height="111" rx="11" fill={active===4?BA_PALETTES[4].top:"#fff"} stroke={active===4?BA_PALETTES[4].accent:"#284b70"} strokeWidth={active===4?2.6:1.6}/><text x="591" y="218" fill="#c65d16" fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="7.5">FR-COD-01 · READY FOR ANALYSIS</text><text x="591" y="239" fill="#173b63" fontWeight="900" fontSize="9">{lang==="vi"?"Một Delivered → một COD item":"One Delivered → one COD item"}</text><text x="591" y="258" fill="#526b82" fontSize="8">✓ Idempotent retry</text><text x="591" y="274" fill="#526b82" fontSize="8">✓ Scan evidence + actor audit</text><text x="591" y="290" fill="#526b82" fontSize="8">✓ Given / When / Then exceptions</text></g>
    <rect x="608" y="320" width="228" height="19" rx="9" fill="#f4f1ff" stroke="#7c3aed"/><text x="722" y="333" textAnchor="middle" fill="#7c3aed" fontWeight="900" fontSize="7.5">OUTPUT · AS-IS + RACI + LOG + GWT</text>
    {playing&&<><circle r="4.5" fill="#2563eb"><animateMotion dur="3.4s" repeatCount="indefinite" path={paths[0]}/></circle><circle r="5" fill="#f59e0b" stroke="#fff" strokeWidth="2"><animateMotion begin="-1.7s" dur="3.4s" repeatCount="indefinite" path="M515 190H548"/></circle></>}
  </svg>;
}

function UseCaseDiagram({config,lang,active,playing,onSelect}:{config:LessonConfig;lang:Language;active:number;playing:boolean;onSelect:(i:number)=>void}) {
  const usePos=[[330,62],[560,62],[330,155],[560,155],[445,250]];
  return <svg viewBox="0 0 900 360" style={{display:"block",width:"100%"}}><BaSvgDefs/><defs><marker id="baUcArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#315779"/></marker></defs>
    <rect x="235" y="18" width="430" height="325" rx="22" fill="#f8fbff" stroke="#284b70" strokeWidth="2"/><text x="450" y="42" textAnchor="middle" fill="#173b63" fontWeight="900" fontSize="10">NEXUS · UC-COD SYSTEM BOUNDARY</text>
    {[[110,"COURIER"],[790,"COD FINANCE"]].map(([x,label])=><g key={String(label)} transform={`translate(${x} 168)`} stroke="#284b70" strokeWidth="2" fill="none"><circle cy="-35" r="13" fill="#eaf3ff"/><path d="M0-22V20M-25-2H25M0 20L-22 52M0 20L22 52"/><text y="75" textAnchor="middle" stroke="none" fill="#526b82" fontWeight="850" fontSize="9">{label}</text></g>)}
    <path d="M135 168H280M620 168H765M135 150L280 90M620 190L765 185" stroke="#315779" strokeWidth="1.8"/>
    {config.nodes.map((node,i)=>{const[x,y]=usePos[i];return <g key={node.id} onClick={()=>onSelect(i)} style={{cursor:"pointer"}} filter="url(#baSharedShadow)"><ellipse cx={x} cy={y} rx={active===i?82:72} ry={active===i?29:25} fill={active===i?BA_PALETTES[i].top:"#fff"} stroke={BA_PALETTES[i].accent} strokeWidth={active===i?2.8:1.6}/><text x={x} y={y+4} textAnchor="middle" fill="#173b63" fontWeight="900" fontSize="9.5">{node[lang][0]}</text></g>})}
    <path d="M402 73H488" stroke="#315779" strokeDasharray="5 4" markerEnd="url(#baUcArrow)"/><text x="445" y="64" textAnchor="middle" fill="#526b82" fontSize="8">«include»</text><path d="M445 225V188" stroke="#7c3aed" strokeDasharray="5 4" markerEnd="url(#baUcArrow)"/><text x="474" y="213" fill="#7c3aed" fontSize="8">«extend»</text>
    {playing&&<circle r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2"><animateMotion dur="3.2s" repeatCount="indefinite" path="M135 150L280 90L402 73H488"/></circle>}
  </svg>;
}

function SequenceDiagram({config,lang,active,playing,onSelect}:{config:LessonConfig;lang:Language;active:number;playing:boolean;onSelect:(i:number)=>void}) {
  const xs=[75,255,445,635,815];
  const stereotypes=["actor","«boundary»","«control»","«entity»","«entity»"];
  const messages=[
    {from:0,to:1,y:100,label:"M1 · confirmDelivery(proof)",target:1,dashed:false},
    {from:1,to:2,y:140,label:"M2 · submit(command)",target:2,dashed:false},
    {from:2,to:3,y:205,label:"M3 · applyDelivered()",target:3,dashed:false},
    {from:2,to:4,y:245,label:"M4 · createReceivable()",target:4,dashed:false},
    {from:2,to:1,y:288,label:"M4a · cachedResult",target:2,dashed:true},
    {from:2,to:1,y:330,label:"M5 · DeliveryResult",target:1,dashed:true},
    {from:1,to:0,y:370,label:"M6 · confirmation",target:0,dashed:true},
  ];
  return <svg viewBox="0 0 900 410" style={{display:"block",width:"100%"}} role="img" aria-label="BCE sequence diagram for UC-COD-01"><BaSvgDefs/><defs><marker id="baSeqArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#315779"/></marker></defs>
    <path d="M14 10H205L218 23H886V399H14Z" fill="#fff" stroke="#b8cee5"/><path d="M205 10V23H218" fill="none" stroke="#b8cee5"/><text x="27" y="29" fill="#173b63" fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="8">sd UC-COD-01 · CONFIRM DELIVERY</text>
    {xs.map((x,i)=>{const node=config.nodes[i];const palette=BA_PALETTES[i];return <g key={node.id} onClick={()=>onSelect(i)} style={{cursor:"pointer"}}><rect x={x-67} y="36" width="134" height="45" rx="7" fill={active===i?palette.top:"#fff"} stroke={active===i?palette.accent:"#284b70"} strokeWidth={active===i?2.7:1.5}/><text x={x} y="53" textAnchor="middle" fill={palette.accent} fontFamily="var(--studio-font-mono,monospace)" fontWeight="900" fontSize="7.5">{stereotypes[i]}</text><text x={x} y="69" textAnchor="middle" fill="#173b63" fontWeight="900" fontSize="8.5">{node[lang][0]}</text><path d={`M${x} 81V393`} stroke={active===i?palette.accent:"#8ba7c2"} strokeWidth={active===i?2:1} strokeDasharray="5 5"/></g>})}
    <rect x="249" y="92" width="12" height="292" rx="4" fill="#fff" stroke={BA_PALETTES[1].accent}/><rect x="439" y="132" width="12" height="218" rx="4" fill="#fff" stroke={BA_PALETTES[2].accent}/><rect x="629" y="196" width="12" height="72" rx="4" fill="#fff" stroke={BA_PALETTES[3].accent}/><rect x="809" y="236" width="12" height="52" rx="4" fill="#fff" stroke={BA_PALETTES[4].accent}/>
    <rect x="225" y="164" width="620" height="145" fill="#f7f3ff" fillOpacity=".55" stroke="#7c3aed" strokeWidth="1.4"/><path d="M225 264H845" stroke="#7c3aed" strokeDasharray="5 4"/><path d="M225 164H280L292 176H225Z" fill="#7c3aed"/><text x="234" y="175" fill="#fff" fontWeight="900" fontSize="7">alt</text><text x="298" y="180" fill="#7c3aed" fontWeight="900" fontSize="7.5">[idempotencyKey is new]</text><text x="237" y="278" fill="#7c3aed" fontWeight="900" fontSize="7.5">[idempotencyKey exists] · no entity mutation</text>
    {messages.map((m,index)=>{const x1=xs[m.from],x2=xs[m.to],color=BA_PALETTES[m.target].accent;return <g key={m.label}><path d={`M${x1} ${m.y}H${x2+(x2<x1?8:-8)}`} stroke={active===m.target?color:"#315779"} strokeWidth={active===m.target?2.8:1.6} strokeDasharray={m.dashed?"5 4":undefined} markerEnd="url(#baSeqArrow)"/><rect x={(x1+x2)/2-64} y={m.y-14} width="128" height="17" rx="8" fill={active===m.target?color:"#fff"} stroke={color}/><text x={(x1+x2)/2} y={m.y-3} textAnchor="middle" fill={active===m.target?"#fff":"#284b70"} fontWeight="850" fontSize="7.2">{m.label}</text>{index===3&&<text x="680" y="259" fill="#c65d16" fontSize="7" fontWeight="850">{`{unique parcelId}`}</text>}</g>})}
    {playing&&<circle r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2" filter="url(#baSharedGlow)"><animate attributeName="cx" values="75;255;445;635;445;815;445;255;75" dur="6s" repeatCount="indefinite"/><animate attributeName="cy" values="100;100;140;205;225;245;330;350;370" dur="6s" repeatCount="indefinite"/></circle>}
  </svg>;
}

export function BaSpecialized25dSimulator({ lang, variant, onSelectConcept }: Props) {
  const config = configs[variant];
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const select = (index: number) => {
    setActive(index);
    const node = config.nodes[index];
    onSelectConcept?.(makeBaConcept({
      id:`ba-${variant}-${node.id}`,
      titleVi:node.vi[0], titleEn:node.en[0],
      leadVi:node.vi[2], leadEn:node.en[2],
      knowledgeVi:node.vi[3], knowledgeEn:node.en[3],
      practiceVi:node.vi[4], practiceEn:node.en[4],
      artifact:node.vi[5], standard:config.standard,
    }));
  };
  useEffect(() => { select(0); }, [variant, lang]);
  const node = config.nodes[active] || config.nodes[0];
  const common={config,lang,active,playing,onSelect:select};
  const diagram = variant === "elicitation" ? <ElicitationDiagram {...common}/>
    : variant === "usecase" ? <UseCaseDiagram {...common}/>
    : variant === "sequence" ? <SequenceDiagram {...common}/>
    : <FlowDiagram {...common}/>;

  return <BaDiagramFrame
    lang={lang}
    title={config.title}
    subtitle={config.subtitle[lang]}
    playing={playing}
    onToggle={()=>setPlaying(v=>!v)}
    onReset={()=>select(0)}
    accent={BA_PALETTES[active%BA_PALETTES.length].accent}
    narrative={node[lang][2]}
    artifact={node[lang][5]}
    theory={{standard:config.standard,principle:config.principle[lang],evidence:config.evidence}}
    selectors={config.nodes.map((item,index)=><BaSelector key={item.id} active={active===index} label={item[lang][0]} color={BA_PALETTES[index%BA_PALETTES.length].accent} onClick={()=>select(index)}/>)}
  >{diagram}</BaDiagramFrame>;
}
