import { Activity, Baby, Check, FileSearch, HeartPulse, MessageCircle, MoreHorizontal, ShieldCheck, Sparkles, Users } from "lucide-react";
import type { ReactNode } from "react";
import type { Project } from "../../types";

function BrowserFrame({ children, url, className = "" }: { children: ReactNode; url: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-line bg-[color-mix(in_srgb,var(--bg-elevated)_70%,transparent)] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.4)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 flex h-5 flex-1 items-center rounded-full bg-[color-mix(in_srgb,var(--fg)_6%,transparent)] px-3 text-[10px] text-subtle">{url}</span>
      </div>
      {children}
    </div>
  );
}

function DevTrackPreview() {
  return (
    <BrowserFrame url="app.devtrack / overview">
      <div className="flex aspect-[16/10] gap-3 bg-[#0b1730] p-3 text-white sm:gap-4 sm:p-4">
        <aside className="hidden w-[19%] shrink-0 rounded-xl bg-[#101f3c] p-2 sm:block">
          <div className="mb-5 flex items-center gap-1.5 text-[10px] font-semibold text-[#9cc1ff]"><span className="h-4 w-4 rounded-md bg-[#3d80ff]" /> DevTrack</div>
          {['Overview', 'Work logs', 'Modules', 'Reports'].map((item, index) => <div key={item} className={`mb-2 rounded-lg px-2 py-1.5 text-[9px] ${index === 0 ? 'bg-[#2b63c7] text-white' : 'text-[#8fa4c6]'}`}>{item}</div>)}
        </aside>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between"><div><p className="text-[9px] text-[#8fa4c6]">Monday, 24 June</p><p className="mt-1 text-xs font-semibold sm:text-sm">Project overview</p></div><div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25456f] text-[#9cc1ff]"><Users size={11} /></div></div>
          <div className="mt-3 grid grid-cols-3 gap-2"><div className="rounded-xl bg-[#14294d] p-2"><p className="text-[8px] text-[#8fa4c6]">Active users</p><p className="mt-1 text-sm font-semibold">20</p></div><div className="rounded-xl bg-[#14294d] p-2"><p className="text-[8px] text-[#8fa4c6]">Pending logs</p><p className="mt-1 text-sm font-semibold">08</p></div><div className="rounded-xl bg-[#14294d] p-2"><p className="text-[8px] text-[#8fa4c6]">Progress</p><p className="mt-1 text-sm font-semibold text-[#8ec0ff]">76%</p></div></div>
          <div className="mt-2 grid grid-cols-[1.15fr_.85fr] gap-2"><div className="rounded-xl bg-[#101f3c] p-2"><div className="flex items-center justify-between"><p className="text-[9px] font-medium">Module progress</p><Activity size={11} className="text-[#8ec0ff]" /></div><div className="mt-3 flex h-16 items-end gap-1.5">{[35, 48, 44, 68, 56, 82, 72, 92].map((height, index) => <span key={index} className="flex-1 rounded-t bg-gradient-to-t from-[#2a65cf] to-[#8ec0ff]" style={{ height: `${height}%` }} />)}</div></div><div className="rounded-xl bg-[#101f3c] p-2"><p className="text-[9px] font-medium">Recent logs</p>{['API review', 'UI polish', 'Test coverage'].map((item, index) => <div key={item} className="mt-2 flex items-center gap-1.5 text-[8px] text-[#9fb2d0]"><span className={`h-1.5 w-1.5 rounded-full ${index === 1 ? 'bg-amber-300' : 'bg-emerald-300'}`} />{item}</div>)}</div></div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function Phone({ children, accent }: { children: ReactNode; accent: string }) {
  return <div className="rounded-[18px] border-[3px] border-[#2b2b3c] bg-[#faf8ff] p-1 shadow-xl" style={{ color: accent }}><div className="overflow-hidden rounded-[13px] bg-[#f8f6ff]">{children}</div></div>;
}

function MomCarePreview() {
  return (
    <BrowserFrame url="MomCare AI / today">
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-[#f0e8fa] via-[#f9eff4] to-[#ded9ff] p-4">
        <div className="absolute left-4 top-4 h-20 w-20 rounded-full bg-[#e9b8d0]/30 blur-2xl" />
        <div className="grid w-[72%] grid-cols-2 gap-4 sm:w-[57%] sm:gap-6">
          <Phone accent="#8b6687"><div className="h-full min-h-[150px] p-2.5 text-[#3d3148] sm:min-h-[205px]"><div className="flex items-center justify-between"><span className="text-[9px] font-semibold">Good morning, Lakshmanan</span><span className="h-4 w-4 rounded-full bg-[#eac6d8]" /></div><div className="mt-3 rounded-xl bg-gradient-to-br from-[#dbb2c6] to-[#b28fc6] p-2.5 text-white"><p className="text-[8px] opacity-75">Week 24</p><p className="mt-1 text-xs font-semibold">Your baby is growing</p><div className="mt-3 flex items-center justify-between"><Baby size={20} /><span className="text-[9px]">28 cm</span></div></div><div className="mt-2 grid grid-cols-2 gap-1.5"><span className="rounded-lg bg-white p-2 text-[8px] shadow-sm"><HeartPulse size={10} className="mb-1" /> Wellness</span><span className="rounded-lg bg-white p-2 text-[8px] shadow-sm"><Check size={10} className="mb-1" /> 3 reminders</span></div></div></Phone>
          <Phone accent="#7c68a3"><div className="min-h-[150px] p-2.5 text-[#3d3148] sm:min-h-[205px]"><div className="flex items-center justify-between"><span className="text-[9px] font-semibold">Family circle</span><Users size={13} /></div><div className="mt-3 rounded-xl bg-white p-2 shadow-sm"><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e6d8fb]"><ShieldCheck size={13} /></span><span className="text-[8px] font-medium">Records sharing</span></div><p className="mt-2 text-[8px] text-[#85798f]">Choose what your family can see.</p><div className="mt-2 flex gap-1"><span className="rounded-full bg-[#eadff9] px-2 py-1 text-[7px]">Appointments</span><span className="rounded-full bg-[#f5dfe9] px-2 py-1 text-[7px]">Growth</span></div></div><div className="mt-2 rounded-xl bg-[#e8e0fa] p-2 text-[8px]"><MessageCircle size={11} className="mb-1" /> Ask MomCare AI</div></div></Phone>
        </div>
      </div>
    </BrowserFrame>
  );
}

function DocuMindPreview() {
  return <BrowserFrame url="documind / review queue"><div className="flex aspect-[16/10] gap-3 bg-[#111827] p-3 text-white sm:p-4"><div className="w-[28%] rounded-xl bg-[#1a2539] p-2"><div className="flex items-center gap-1.5 text-[9px] font-semibold text-[#a7c7ff]"><FileSearch size={12} /> DocuMind</div>{['All documents', 'Needs review', 'Approved'].map((item, index) => <div key={item} className={`mt-3 rounded-lg p-1.5 text-[8px] ${index === 1 ? 'bg-[#354f77]' : 'text-[#91a0ba]'}`}>{item}</div>)}</div><div className="min-w-0 flex-1"><div className="flex items-center justify-between"><p className="text-xs font-semibold">Invoice_7788.pdf</p><span className="rounded-full bg-amber-300/15 px-2 py-1 text-[8px] text-amber-200">Needs review</span></div><div className="mt-3 grid grid-cols-[.9fr_1.1fr] gap-2"><div className="rounded-xl bg-[#f8f6ef] p-3 text-[#667085]"><div className="h-2 w-16 bg-[#d5d9e2]" /><div className="mt-3 space-y-2">{[1,2,3,4,5].map((line) => <div key={line} className="h-1.5 rounded bg-[#e1e4ea]" style={{ width: `${65 + line * 5}%` }} />)}</div><div className="mt-5 h-8 rounded bg-[#e6eaf1]" /></div><div className="rounded-xl bg-[#1b2b46] p-2.5"><div className="flex items-center gap-1.5 text-[9px] font-medium text-[#b9d0ff]"><Sparkles size={11} /> Extraction assistant</div>{['GSTIN', 'Total', 'Due date'].map((item, index) => <div key={item} className="mt-3 flex items-center justify-between border-b border-white/10 pb-2 text-[8px]"><span className="text-[#8ea0bb]">{item}</span><span className={index === 1 ? 'text-amber-200' : 'text-emerald-200'}>{index === 1 ? 'Review' : 'Verified'}</span></div>)}<div className="mt-3 rounded-lg bg-[#6d9eff]/15 p-2 text-[8px] text-[#b9d0ff]">Source: page 1, table 2</div></div></div></div></div></BrowserFrame>;
}

function SkinFirstPreview() {
  return <BrowserFrame url="skin first / favorites"><div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-[#f5ddd2] to-[#e7eef7] p-5"><div className="w-[52%] rounded-[18px] bg-[#fbfaf8] p-3 text-[#3c3432] shadow-xl"><div className="flex items-center justify-between"><p className="text-[10px] font-semibold">Skin First</p><MoreHorizontal size={13} /></div><div className="mt-3 rounded-xl bg-gradient-to-br from-[#d8b5a6] to-[#f0d8c8] p-3"><p className="text-[8px]">Your routine</p><p className="mt-1 text-sm font-semibold">Keep it simple.</p></div><div className="mt-2 flex items-center justify-between text-[8px] text-[#766c69]"><span>Favorites</span><span className="text-[#9b6f62]">8 saved</span></div><div className="mt-2 grid grid-cols-3 gap-1.5">{[1,2,3].map((item) => <span key={item} className="h-10 rounded-lg bg-[#eadbd4]" />)}</div></div></div></BrowserFrame>;
}

/** Purpose-built illustrative previews stand in for unavailable product screenshots. */
export function ScreenshotMock({ project, className = "" }: { project: Project; className?: string }) {
  if (project.image) return <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" decoding="async" className={`aspect-[16/10] w-full object-cover object-top ${className}`} />;
  const preview = project.id === "devtrack" ? <DevTrackPreview /> : project.id === "momcare" ? <MomCarePreview /> : project.id === "documind" ? <DocuMindPreview /> : <SkinFirstPreview />;
  return <div className={className}>{preview}</div>;
}
