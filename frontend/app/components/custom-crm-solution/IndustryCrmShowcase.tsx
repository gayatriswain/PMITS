"use client";

import { useFitScale } from "../shared/useFitScale";

const CANVAS_W = 650;
const CANVAS_H = 430;
const NAVY = "#0b1f3f";
const TEAL = "#0f8a83";

const FUNNEL_COLORS = ["#1d4ed8", "#0ea5e9", "#10b981", "#f59e0b", "#8b5cf6"];
const FUNNEL_WIDTHS = ["100%", "82%", "64%", "48%", "34%"];

interface IndustryUiSpec {
  sidebar: string[];
  greeting: string;
  kpis: { label: string; value: string; delta: string }[];
  funnelTitle: string;
  funnelCounts: string[];
  overviewTitle: string;
  overviewValue: string;
  overviewDelta: string;
  scheduleTitle: string;
  schedule: { name: string; initials: string; time: string; tone: string }[];
  activities: { text: string; time: string }[];
  floatLeft: { value: string; label: string };
  floatTopRight: { value: string; label: string };
  floatBottomRight: { value: string; label: string };
}

const INDUSTRY_SPECS: IndustryUiSpec[] = [
  // 0: Real Estate CRM
  {
    sidebar: ["Dashboard", "Leads", "Properties", "Site Visits", "Deals", "Clients", "Tasks", "Reports", "Settings"],
    greeting: "Good morning, Arjun",
    kpis: [
      { label: "New Leads", value: "248", delta: "↑ 18% vs last mo" },
      { label: "Site Visits", value: "86", delta: "↑ 12% vs last mo" },
      { label: "In Pipeline", value: "128", delta: "↑ 24% vs last mo" },
      { label: "Closed Deals", value: "42", delta: "↑ 30% vs last mo" },
    ],
    funnelTitle: "Deal Pipeline",
    funnelCounts: ["248", "186", "124", "64", "42"],
    overviewTitle: "Revenue Overview",
    overviewValue: "₹2.45 Cr",
    overviewDelta: "↑ 28% vs last mo",
    scheduleTitle: "Upcoming Site Visits",
    schedule: [
      { name: "Grandview Residency", initials: "GR", time: "Today, 10:30 AM", tone: "#0f8a83" },
      { name: "Sunrise Apartments", initials: "SA", time: "Today, 02:00 PM", tone: "#2563eb" },
      { name: "Palm Springs Villa", initials: "PS", time: "Tomorrow, 11:00 AM", tone: "#0284c7" },
    ],
    activities: [
      { text: "New lead Rahul Sharma added", time: "10:30 AM" },
      { text: "Site visit with Anita Verma", time: "11:15 AM" },
      { text: "Deal closed with Mehta Family", time: "Yesterday" },
    ],
    floatLeft: { value: "1,250+", label: "Properties Managed" },
    floatTopRight: { value: "850+", label: "Active Clients" },
    floatBottomRight: { value: "₹12.8 Cr", label: "Revenue Generated" },
  },
  // 1: Education CRM
  {
    sidebar: ["Dashboard", "Enquiries", "Admissions", "Students", "Courses", "Fees", "Counsellors", "Reports", "Settings"],
    greeting: "Good morning, Meera",
    kpis: [
      { label: "New Enquiries", value: "340", delta: "↑ 21% vs last mo" },
      { label: "Counselling", value: "112", delta: "↑ 14% vs last mo" },
      { label: "Applications", value: "194", delta: "↑ 19% vs last mo" },
      { label: "Admissions", value: "76", delta: "↑ 26% vs last mo" },
    ],
    funnelTitle: "Admission Funnel",
    funnelCounts: ["340", "245", "194", "118", "76"],
    overviewTitle: "Fee Collections",
    overviewValue: "₹1.84 Cr",
    overviewDelta: "↑ 24% vs last mo",
    scheduleTitle: "Upcoming Counselling",
    schedule: [
      { name: "B.Tech Batch Intake", initials: "BT", time: "Today, 10:00 AM", tone: "#0f8a83" },
      { name: "MBA Walk-in Review", initials: "MB", time: "Today, 01:30 PM", tone: "#2563eb" },
      { name: "Parent Orientation", initials: "PO", time: "Tomorrow, 11:00 AM", tone: "#0284c7" },
    ],
    activities: [
      { text: "New enquiry Riya Nair added", time: "10:12 AM" },
      { text: "Scholarship verified for Patel", time: "12:40 PM" },
      { text: "Admission fee settled", time: "Yesterday" },
    ],
    floatLeft: { value: "3,200+", label: "Active Students" },
    floatTopRight: { value: "38%", label: "Higher Admissions" },
    floatBottomRight: { value: "₹4.6 Cr", label: "Fees Tracked" },
  },
  // 2: Healthcare CRM
  {
    sidebar: ["Dashboard", "Patients", "Appointments", "Doctors", "Visits", "Records", "Follow-ups", "Reports", "Settings"],
    greeting: "Good morning, Dr. Rao",
    kpis: [
      { label: "New Patients", value: "415", delta: "↑ 16% vs last mo" },
      { label: "Appointments", value: "142", delta: "↑ 18% vs last mo" },
      { label: "Follow-ups", value: "88", delta: "↑ 22% vs last mo" },
      { label: "Visits Done", value: "310", delta: "↑ 25% vs last mo" },
    ],
    funnelTitle: "Patient Care Flow",
    funnelCounts: ["415", "328", "264", "190", "142"],
    overviewTitle: "Clinic Growth",
    overviewValue: "₹2.18 Cr",
    overviewDelta: "↑ 27% vs last mo",
    scheduleTitle: "Today's Appointments",
    schedule: [
      { name: "Cardiology Checkup", initials: "CC", time: "Today, 10:15 AM", tone: "#0f8a83" },
      { name: "Dental Consultation", initials: "DC", time: "Today, 01:00 PM", tone: "#2563eb" },
      { name: "Post-Op Follow-up", initials: "PF", time: "Tomorrow, 09:30 AM", tone: "#0284c7" },
    ],
    activities: [
      { text: "Reminder sent to 48 patients", time: "09:45 AM" },
      { text: "Lab report — Priya Sen", time: "11:20 AM" },
      { text: "Follow-up with Dr. Roy", time: "Yesterday" },
    ],
    floatLeft: { value: "2,400+", label: "Patients Managed" },
    floatTopRight: { value: "98.4%", label: "Visit Completion" },
    floatBottomRight: { value: "45%", label: "Fewer No-Shows" },
  },
  // 3: Logistics CRM
  {
    sidebar: ["Dashboard", "Enquiries", "Quotes", "Bookings", "Shipments", "Fleet", "Dispatch", "Reports", "Settings"],
    greeting: "Good morning, Kabir",
    kpis: [
      { label: "Active Quotes", value: "195", delta: "↑ 15% vs last mo" },
      { label: "In Transit", value: "128", delta: "↑ 20% vs last mo" },
      { label: "Fleet Active", value: "64", delta: "↑ 9% vs last mo" },
      { label: "On-Time Rate", value: "98.4%", delta: "↑ 4% delivery SLA" },
    ],
    funnelTitle: "Dispatch Pipeline",
    funnelCounts: ["195", "156", "128", "96", "84"],
    overviewTitle: "Freight Volume",
    overviewValue: "₹3.12 Cr",
    overviewDelta: "↑ 30% vs last mo",
    scheduleTitle: "Upcoming Dispatches",
    schedule: [
      { name: "Delhi -> Mumbai Express", initials: "DM", time: "Today, 11:00 AM", tone: "#0f8a83" },
      { name: "Pune Cold-Chain Load", initials: "PC", time: "Today, 03:30 PM", tone: "#2563eb" },
      { name: "Port Container #409", initials: "P4", time: "Tomorrow, 08:00 AM", tone: "#0284c7" },
    ],
    activities: [
      { text: "POD confirmed — #812", time: "10:05 AM" },
      { text: "Quote signed by Apex Retail", time: "11:40 AM" },
      { text: "Route optimized — 18% faster", time: "Yesterday" },
    ],
    floatLeft: { value: "4,800+", label: "Shipments Tracked" },
    floatTopRight: { value: "98.4%", label: "On-Time Delivery" },
    floatBottomRight: { value: "30%", label: "Faster Turnaround" },
  },
  // 4: Finance CRM
  {
    sidebar: ["Dashboard", "Leads", "KYC", "Proposals", "Portfolios", "Clients", "Compliance", "Reports", "Settings"],
    greeting: "Good morning, Vikram",
    kpis: [
      { label: "New Leads", value: "184", delta: "↑ 19% vs last mo" },
      { label: "KYC Verified", value: "126", delta: "↑ 23% vs last mo" },
      { label: "Proposals Sent", value: "94", delta: "↑ 17% vs last mo" },
      { label: "Onboarded", value: "58", delta: "↑ 29% vs last mo" },
    ],
    funnelTitle: "Client Onboarding",
    funnelCounts: ["184", "152", "126", "94", "58"],
    overviewTitle: "AUM Growth",
    overviewValue: "₹18.4 Cr",
    overviewDelta: "↑ 32% vs last mo",
    scheduleTitle: "Upcoming Reviews",
    schedule: [
      { name: "Q4 Wealth Audit — Jain", initials: "JW", time: "Today, 10:45 AM", tone: "#0f8a83" },
      { name: "Corporate Credit Pitch", initials: "CC", time: "Today, 02:15 PM", tone: "#2563eb" },
      { name: "HNI Portfolio Review", initials: "HP", time: "Tomorrow, 11:30 AM", tone: "#0284c7" },
    ],
    activities: [
      { text: "e-KYC verified — N. Malhotra", time: "10:15 AM" },
      { text: "Investment proposal signed", time: "12:05 PM" },
      { text: "Quarterly check passed", time: "Yesterday" },
    ],
    floatLeft: { value: "₹180 Cr", label: "Portfolios Managed" },
    floatTopRight: { value: "620+", label: "Verified Clients" },
    floatBottomRight: { value: "35%", label: "Faster Onboarding" },
  },
  // 5: Manufacturing CRM
  {
    sidebar: ["Dashboard", "Dealers", "Enquiries", "Quotes", "Orders", "Inventory", "Service", "Reports", "Settings"],
    greeting: "Good morning, Sanjay",
    kpis: [
      { label: "Dealer Leads", value: "210", delta: "↑ 16% vs last mo" },
      { label: "Active Quotes", value: "118", delta: "↑ 21% vs last mo" },
      { label: "Orders Booked", value: "74", delta: "↑ 24% vs last mo" },
      { label: "Repeat Rate", value: "62%", delta: "↑ 14% vs last mo" },
    ],
    funnelTitle: "Order Pipeline",
    funnelCounts: ["210", "164", "118", "89", "74"],
    overviewTitle: "Production Sales",
    overviewValue: "₹6.90 Cr",
    overviewDelta: "↑ 26% vs last mo",
    scheduleTitle: "Upcoming Dispatches",
    schedule: [
      { name: "West Zone Dealer Lot", initials: "WZ", time: "Today, 11:00 AM", tone: "#0f8a83" },
      { name: "CNC Parts PO #318", initials: "CN", time: "Today, 03:00 PM", tone: "#2563eb" },
      { name: "AMC Service Visit", initials: "AM", time: "Tomorrow, 10:00 AM", tone: "#0284c7" },
    ],
    activities: [
      { text: "Quote sent to Bharat Motors", time: "10:25 AM" },
      { text: "Order #419 dispatched", time: "01:10 PM" },
      { text: "Service ticket #94 closed", time: "Yesterday" },
    ],
    floatLeft: { value: "640+", label: "Active Dealers" },
    floatTopRight: { value: "96.8%", label: "SLA Compliance" },
    floatBottomRight: { value: "28%", label: "More Repeat Orders" },
  },
];

export default function IndustryCrmShowcase({
  index,
  workflow,
}: {
  index: number;
  workflow: string[];
}) {
  const spec = INDUSTRY_SPECS[index % INDUSTRY_SPECS.length] ?? INDUSTRY_SPECS[0];
  const { ref, scale } = useFitScale(CANVAS_W);

  return (
    <div className="relative w-full pt-14 sm:pt-20 pb-6 sm:pb-8 pl-2 pr-2 sm:pl-[80px] sm:pr-[96px] xl:pl-[92px] xl:pr-[106px]">
      {/* Large soft cyan circular glow seated behind the tilted tablet */}
      <div
        className="pointer-events-none absolute left-[48%] top-[52%] -translate-x-1/2 -translate-y-1/2 w-[62%] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_30%,#bae6fd_0%,#67e8f9_46%,#0f8a83_96%)] opacity-45"
        aria-hidden
      />

      {/* Soft ground contact shadow under the tilted assembly */}
      <div
        className="pointer-events-none absolute bottom-3 left-[12%] right-[14%] h-6 rounded-full bg-[#0f2333]/18 blur-xl"
        aria-hidden
      />

      {/* Main Static 3D Tilted Tablet Screen */}
      <div
        ref={ref}
        className="relative z-10 w-full aspect-[650/430] rounded-[18px] sm:rounded-[22px] border-[3px] border-[#e0f2fe] bg-white shadow-[7px_8px_0_#bae6fd,12px_13px_0_rgba(14,165,233,0.14),0_28px_60px_-18px_rgba(15,35,51,0.3)] overflow-hidden [transform:perspective(1050px)_rotateY(-12deg)_rotateX(3deg)_rotateZ(-0.4deg)]"
      >
        <div
          className="flex origin-top-left select-none bg-[#f4f7fb] text-left"
          style={{
            width: CANVAS_W,
            height: CANVAS_H,
            transform: `scale(${scale})`,
            visibility: scale ? "visible" : "hidden",
            color: NAVY,
          }}
        >
          {/* Dark Navy Left Sidebar */}
          <aside
            className="flex w-[118px] shrink-0 flex-col px-2.5 py-3.5"
            style={{ background: `linear-gradient(180deg, ${NAVY}, #071530)` }}
          >
            <div className="mb-3.5 flex items-center gap-1.5 px-1.5 text-[12px] font-extrabold tracking-wide text-white">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-[#0f8a83]/30 text-[#2dd4bf]">
                <svg viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M8 2 14 5.5 8 9 2 5.5Z M2 10l6 3.5 6-3.5" strokeLinejoin="round" />
                </svg>
              </span>
              ProManage
            </div>
            <ul className="flex flex-col gap-[3px]">
              {spec.sidebar.map((item, sIdx) => (
                <li
                  key={item}
                  className={`flex h-[27px] items-center gap-2 rounded-md px-2 text-[9.5px] font-medium ${
                    sIdx === 0 ? "text-white font-semibold shadow-sm" : "text-slate-300"
                  }`}
                  style={sIdx === 0 ? { backgroundColor: TEAL } : undefined}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                  <span className="truncate">{item}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main Dashboard Panel */}
          <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3">
            {/* Top Bar */}
            <div className="flex items-center gap-2">
              <div>
                <p className="text-[13.5px] font-extrabold leading-none">Dashboard</p>
                <p className="text-[8.5px] text-slate-500 mt-0.5">{spec.greeting} 👋</p>
              </div>
              <div className="ml-auto flex h-[22px] w-[145px] items-center gap-1.5 rounded-md bg-white px-2 text-[8.5px] text-slate-400 ring-1 ring-slate-200/80">
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                Search anything...
              </div>
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-md bg-white text-[11px] font-bold text-slate-600 ring-1 ring-slate-200">
                +
              </span>
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-gradient-to-br from-[#14b8a6] to-[#2563eb] text-[8.5px] font-bold text-white">
                AK
              </span>
            </div>

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-4 gap-2">
              {spec.kpis.map((k) => (
                <div key={k.label} className="rounded-lg bg-white px-2.5 py-2 ring-1 ring-slate-200/80 shadow-[0_2px_6px_-3px_rgba(15,35,51,0.1)]">
                  <p className="truncate text-[8.5px] font-medium text-slate-500">{k.label}</p>
                  <p className="mt-0.5 text-[16px] font-extrabold leading-tight tabular-nums">{k.value}</p>
                  <p className="truncate text-[7.5px] font-semibold text-emerald-600">{k.delta}</p>
                </div>
              ))}
            </div>

            {/* Middle Row: Funnel + Area Revenue Chart */}
            <div className="grid grid-cols-[0.95fr_1.15fr] gap-2">
              {/* Funnel Card */}
              <div className="rounded-lg bg-white px-2.5 py-2.5 ring-1 ring-slate-200/80 shadow-[0_2px_6px_-3px_rgba(15,35,51,0.1)]">
                <p className="text-[10px] font-bold mb-2">{spec.funnelTitle}</p>
                <div className="flex flex-col gap-1.5">
                  {workflow.slice(0, 5).map((stage, sIdx) => (
                    <div key={stage} className="grid grid-cols-[64px_1fr_26px] items-center gap-1.5">
                      <span className="truncate text-[8.5px] font-medium text-slate-600">{stage}</span>
                      <div className="flex justify-center">
                        <span
                          className="block h-[12px] rounded-[3px]"
                          style={{
                            width: FUNNEL_WIDTHS[sIdx] ?? "40%",
                            backgroundColor: FUNNEL_COLORS[sIdx % FUNNEL_COLORS.length],
                          }}
                        />
                      </div>
                      <span className="text-right text-[8.5px] font-bold tabular-nums text-slate-700">
                        {spec.funnelCounts[sIdx] ?? "42"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue Area Chart Card */}
              <div className="rounded-lg bg-white px-2.5 py-2.5 ring-1 ring-slate-200/80 shadow-[0_2px_6px_-3px_rgba(15,35,51,0.1)] flex flex-col">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-bold">{spec.overviewTitle}</p>
                    <p className="mt-0.5 text-[15px] font-extrabold leading-none">{spec.overviewValue}</p>
                    <p className="text-[7.5px] font-semibold text-emerald-600 mt-0.5">{spec.overviewDelta}</p>
                  </div>
                  <span className="rounded bg-[#0b1f3f] px-2 py-0.5 text-[8px] font-bold text-white shadow">
                    {spec.overviewValue}
                  </span>
                </div>
                <svg viewBox="0 0 260 88" className="mt-1 w-full flex-1" aria-hidden>
                  <defs>
                    <linearGradient id="tiltAreaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 72 L46 65 L80 61 L114 52 L148 48 L182 36 L216 40 L248 20 L248 80 L12 80 Z"
                    fill="url(#tiltAreaFill)"
                  />
                  <path
                    d="M12 72 L46 65 L80 61 L114 52 L148 48 L182 36 L216 40 L248 20"
                    fill="none"
                    stroke="#0f8a83"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {[
                    [12, 72],
                    [46, 65],
                    [80, 61],
                    [114, 52],
                    [148, 48],
                    [182, 36],
                    [216, 40],
                    [248, 20],
                  ].map(([cx, cy], pIdx) => (
                    <circle key={pIdx} cx={cx} cy={cy} r={pIdx === 7 ? 3.5 : 2.2} fill="#0f8a83" stroke="#fff" strokeWidth="1" />
                  ))}
                </svg>
                <div className="flex justify-between px-1 text-[7px] text-slate-400">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"].map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Grid: Upcoming Schedule + Recent Activities */}
            <div className="grid flex-1 min-h-0 grid-cols-2 gap-2">
              <div className="rounded-lg bg-white px-2.5 py-2 ring-1 ring-slate-200/80 shadow-[0_2px_6px_-3px_rgba(15,35,51,0.1)]">
                <p className="text-[10px] font-bold mb-1.5">{spec.scheduleTitle}</p>
                <ul className="flex flex-col gap-1.5">
                  {spec.schedule.map((item) => (
                    <li key={item.name} className="flex items-center gap-1.5 text-[8px]">
                      <span
                        className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-white"
                        style={{ backgroundColor: item.tone }}
                      >
                        {item.initials}
                      </span>
                      <span className="truncate font-semibold text-slate-700">{item.name}</span>
                      <span className="ml-auto shrink-0 text-[7.5px] text-slate-400">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-white px-2.5 py-2 ring-1 ring-slate-200/80 shadow-[0_2px_6px_-3px_rgba(15,35,51,0.1)]">
                <p className="text-[10px] font-bold mb-1.5">Recent Activities</p>
                <ul className="flex flex-col gap-1.5">
                  {spec.activities.map((act) => (
                    <li key={act.text} className="flex items-center gap-1.5 text-[8px]">
                      <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded bg-teal-50 text-[#0f8a83]">
                        <svg viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3.5 8.5 6.5 11.5 12.5 5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="truncate font-medium text-slate-700">{act.text}</span>
                      <span className="ml-auto shrink-0 text-[7.5px] text-slate-400">{act.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* Crisp subtle glass reflection */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/20 via-transparent to-[#0f172a]/[0.03]"
          aria-hidden
        />
      </div>

      {/* Orbiting Floating Tilted Metric Badges (larger bold elements, seated cleanly inside column bounds) */}
      <div className="hidden sm:flex absolute left-0 top-[57%] -translate-y-1/2 z-20 lg:max-xl:scale-[0.88] lg:origin-left flex-col items-center rounded-2xl bg-white border border-sky-100 px-4 py-3 shadow-[4px_5px_0_#d8ecf8,0_18px_36px_-12px_rgba(15,35,51,0.24)] [transform:perspective(750px)_rotateY(-11deg)_rotateX(2deg)]">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-[#0f8a83]">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
            <path d="M4 20V6a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v14M13 10h5a1 1 0 0 1 1 1v9M2 20h20" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="mt-1.5 text-[17px] xl:text-[19px] font-extrabold text-[#0f2333] leading-none">{spec.floatLeft.value}</span>
        <span className="mt-1 text-[10.5px] xl:text-[11px] font-semibold text-slate-600 whitespace-nowrap">{spec.floatLeft.label}</span>
      </div>

      <div className="hidden sm:flex absolute right-0 top-[20%] z-20 lg:max-xl:scale-[0.88] lg:origin-right flex-col items-center rounded-2xl bg-white border border-sky-100 px-4 py-3 shadow-[5px_5px_0_#d8ecf8,0_18px_36px_-12px_rgba(15,35,51,0.24)] [transform:perspective(750px)_rotateY(-9deg)_rotateX(3deg)]">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-[#0f8a83]">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
            <circle cx="9" cy="8" r="3" />
            <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 6a2.5 2.5 0 0 1 0 5M20 19a4.5 4.5 0 0 0-3-4.2" strokeLinecap="round" />
          </svg>
        </span>
        <span className="mt-1.5 text-[17px] xl:text-[19px] font-extrabold text-[#0f2333] leading-none">{spec.floatTopRight.value}</span>
        <span className="mt-1 text-[10.5px] xl:text-[11px] font-semibold text-slate-600 whitespace-nowrap">{spec.floatTopRight.label}</span>
      </div>

      <div className="hidden sm:flex absolute right-0 bottom-[8%] z-20 lg:max-xl:scale-[0.88] lg:origin-right flex-col items-center rounded-2xl bg-white border border-sky-100 px-4 py-3 shadow-[5px_6px_0_#d8ecf8,0_20px_40px_-12px_rgba(15,35,51,0.26)] [transform:perspective(750px)_rotateY(-9deg)_rotateX(-3deg)]">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-[#0f8a83]">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
            <circle cx="12" cy="12" r="9" />
            <path d="M9 8.5h6M9 11.5h6M11 8.5c2.5 0 2.5 3 0 3H9l4 4.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="mt-1.5 text-[17px] xl:text-[19px] font-extrabold text-[#0f2333] leading-none">{spec.floatBottomRight.value}</span>
        <span className="mt-1 text-[10.5px] xl:text-[11px] font-semibold text-slate-600 whitespace-nowrap">{spec.floatBottomRight.label}</span>
      </div>
    </div>
  );
}
