"use client";

import { useEffect, useRef, useState } from "react";
import OrbCanvas, { type OrbCanvasHandle } from "@/components/home/OrbCanvas";

type SandboxStep = { num: string; title: string; detail: string };

type SandboxScenario = {
  source: string;
  time: string;
  incoming: string;
  steps: SandboxStep[];
  draft: string;
  crm: string;
};

/* The four sandbox scenarios from the approved comp, verbatim except for
   the price-free generalization of the scenario 1 draft (no official
   prices on public pages; the demo reply confirms a fixed scope after a
   review instead of quoting a number). Scenario 0 is the frozen comp
   state and the server-rendered first paint; the island only swaps the
   scenario, steps, and the approval controls after hydration. */
const scenarios: SandboxScenario[] = [
  {
    source: "WhatsApp Business / Lagos & UK Enquiry",
    time: "11:14 PM",
    incoming:
      '"Good evening, we run a dental clinic in Lekki and want to know your website redesign range and if we can add WhatsApp booking."',
    steps: [
      {
        num: "Step 1",
        title: "Rule Filter",
        detail: "Matched approved price sheet ($0 LLM cost)",
      },
      {
        num: "Step 2",
        title: "AI Qualification",
        detail: "Intent: Redesign + Booking | Priority: High",
      },
      {
        num: "Step 3",
        title: "CRM & Draft",
        detail: "Lead row created + friendly reply staged",
      },
    ],
    draft:
      '"Good evening! Thank you for reaching out. Our website redesign packages are confirmed at a fixed scope after a short review call, and we can integrate WhatsApp booking directly. Would you like to book that review call tomorrow?"',
    crm: "CRM Lead Row #209 Created",
  },
  {
    source: "24/7 Booking AI / Google Calendar Sync",
    time: "07:42 AM",
    incoming:
      '"Hi, can I book a 20-minute consultation this Thursday afternoon? Also, we need two team members on the call."',
    steps: [
      {
        num: "Step 1",
        title: "Calendar Check",
        detail: "Read live Google Calendar openings",
      },
      {
        num: "Step 2",
        title: "Provisional Hold",
        detail: "Held Thu 14:00 slot + reminder queued",
      },
      {
        num: "Step 3",
        title: "Staff Alert",
        detail: "Flagged multi-guest request for host",
      },
    ],
    draft:
      '"Hi! Thursday at 14:00 is available. I have placed a provisional hold for your team and queued an email plus WhatsApp reminder. Please share the second attendee email to confirm."',
    crm: "Calendar Slot Held: Thu 14:00",
  },
  {
    source: "Inbox Triage AI / Gmail & Outlook",
    time: "09:18 AM",
    incoming:
      '"Subject: Quote request for 5-page service site + monthly SEO care. We want to launch next month in London."',
    steps: [
      {
        num: "Step 1",
        title: "Auto-Sorting",
        detail: "Tagged: Priority Quote (vs FAQ / Admin)",
      },
      {
        num: "Step 2",
        title: "Context Match",
        detail: "Pulled UK service scope & timeline rules",
      },
      {
        num: "Step 3",
        title: "Draft Reply",
        detail: "Warm reply drafted in your brand tone",
      },
    ],
    draft:
      '"Hello, thank you for your enquiry. A 5-page service website with monthly SEO care fits our Growth track (3 to 5 weeks). I have attached our scope questions so we can prepare a fixed quote."',
    crm: "Inbox Label: Priority Quote",
  },
  {
    source: "SOP Assistant / Internal Team Slack & WhatsApp",
    time: "02:05 PM",
    incoming:
      '"Team question: A client asked whether they keep full ownership of their API keys and what our refund policy says once work starts."',
    steps: [
      {
        num: "Step 1",
        title: "Handbook Lookup",
        detail: "Searched internal SOP & Terms docs",
      },
      {
        num: "Step 2",
        title: "Zero Guesswork",
        detail: "Cited exact Section 4.2 & Ownership clause",
      },
      {
        num: "Step 3",
        title: "Team Answer",
        detail: "Verified answer ready to share",
      },
    ],
    draft:
      '"Per Company Handbook Sec 4.2: Clients retain 100% ownership of all domains, API keys, and workflow accounts. Refunds are not issued once scoped build work begins, as deliverables are confirmed upfront."',
    crm: "Source: Handbook Sec 4.2",
  },
];

const tabLabels = ["WhatsApp Lead AI", "24/7 Booking AI", "Inbox Triage AI", "SOP Assistant"];

const activeTab =
  "rounded-lg border border-[#DEC48E]/50 bg-[#132E4D] px-3 py-2 text-xs font-medium text-[#DEC48E] transition";
const idleTab =
  "rounded-lg border border-transparent bg-white/[0.03] px-3 py-2 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]";

export default function WorkflowSandbox() {
  const orbRef = useRef<OrbCanvasHandle>(null);
  const [idx, setIdx] = useState(0);
  const [locked, setLocked] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(scenarios[0].draft);
  const [editValue, setEditValue] = useState(scenarios[0].draft);
  const [result, setResult] = useState("Ready for Review");
  const [approved, setApproved] = useState(false);

  const scenario = scenarios[idx];

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || locked) return;
    const timer = setTimeout(() => {
      const next = (idx + 1) % scenarios.length;
      setIdx(next);
      setDraft(scenarios[next].draft);
      setEditValue(scenarios[next].draft);
      setEditing(false);
      setApproved(false);
      setResult("Ready for Review");
    }, 8500);
    return () => clearTimeout(timer);
  }, [idx, locked]);

  const resetFor = (next: number) => {
    setLocked(true);
    setIdx(next);
    setDraft(scenarios[next].draft);
    setEditValue(scenarios[next].draft);
    setEditing(false);
    setApproved(false);
    setResult("Ready for Review");
    orbRef.current?.pulse();
  };

  const selectTab = (next: number) => resetFor(next);

  const approve = () => {
    setLocked(true);
    orbRef.current?.pulse();
    if (editing) {
      setDraft(editValue);
      setEditing(false);
    }
    setApproved(true);
    setResult("Approved & Sent");
  };

  const toggleEdit = () => {
    setLocked(true);
    if (editing) {
      setEditing(false);
      setResult("Draft Updated");
    } else {
      setEditing(true);
      setResult("Editing Draft");
    }
  };

  return (
    <div className="studio-glass border-beam overflow-hidden rounded-2xl shadow-[0_36px_90px_-24px_rgba(0,0,0,0.96)]">
      {/* Studio top bar + WebGL2 orb */}
      <div className="flex items-center justify-between gap-4 border-b border-[#B89B62]/20 bg-[#0A0F18]/95 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3.5">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#DEC48E]/45 bg-[#05070A] shadow-[0_0_22px_rgba(184,155,98,0.28)]">
            <OrbCanvas ref={orbRef} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold text-[#F4F6F9]">AI Workflow Sandbox</span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#DEC48E]/40 bg-[#132E4D] px-2 py-0.5 font-mono text-[9.5px] text-[#DEC48E]">
                <span className={approved ? "h-1.5 w-1.5 rounded-full bg-[#DEC48E]" : "status-pulse h-1.5 w-1.5 rounded-full bg-[#DEC48E]"} />
                {approved ? "Approved & Logged" : "Awaiting Approval"}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[10px] text-[#A9B4C6]">
              Test human-in-the-loop control live across 4 business workflows
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-1.5 sm:flex">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DEC48E]/80" />
        </div>
      </div>

      {/* Scenario tabs */}
      <div
        className="flex flex-wrap gap-2 border-b border-white/[0.06] bg-[#05070A]/80 px-4 pb-2.5 pt-3"
        role="tablist"
        aria-label="AI Workflow Sandbox Scenarios"
      >
        {tabLabels.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className={i === idx ? activeTab : idleTab}
            onClick={() => selectTab(i)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Sandbox body */}
      <div className="space-y-4 bg-[#05070A] p-4 sm:p-6">
        {/* Incoming event */}
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0F18] p-4">
          <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] text-[#A9B4C6]">
            <span className="text-[#DEC48E]">{scenario.source}</span>
            <span>{scenario.time}</span>
          </div>
          <p className="text-xs leading-relaxed text-[#F4F6F9] sm:text-sm">{scenario.incoming}</p>
        </div>

        {/* 3-step processing pipeline */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {scenario.steps.map((step) => (
            <div key={step.num} className="fade-slide-in rounded-xl border border-white/[0.07] bg-[#0A0F18] p-3">
              <span className="block font-mono text-[9.5px] text-[#DEC48E]">
                {step.num} / {step.title}
              </span>
              <span className="mt-1 block text-[11px] leading-snug text-[#A9B4C6]">{step.detail}</span>
            </div>
          ))}
        </div>

        {/* Draft preview with human approval gate */}
        <div className="space-y-3 rounded-xl border border-[#DEC48E]/40 bg-gradient-to-br from-[#132E4D]/70 to-[#0A0F18] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#DEC48E]">
              Drafted Output / Human Approval Gate
            </span>
            <span
              className={
                approved
                  ? "rounded-full border border-[#DEC48E]/60 bg-[#B89B62]/25 px-2.5 py-0.5 font-mono text-[10px] text-[#DEC48E]"
                  : "rounded-full border border-white/10 bg-[#05070A] px-2.5 py-0.5 font-mono text-[10px] text-[#A9B4C6]"
              }
            >
              {result}
            </span>
          </div>

          {editing ? (
            <textarea
              rows={2}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="w-full rounded-lg border border-[#DEC48E]/50 bg-[#05070A] p-2.5 text-xs text-[#F4F6F9] focus:border-[#DEC48E] focus:outline-none"
              aria-label="Edit draft before sending"
            />
          ) : (
            <p className="text-xs leading-relaxed text-[#F4F6F9] sm:text-sm">{draft}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn-gold rounded-lg px-4 py-2 text-xs font-semibold"
                onClick={approve}
              >
                Approve & Send
              </button>
              <button
                type="button"
                className="btn-glass rounded-lg px-3.5 py-2 text-xs font-semibold"
                onClick={toggleEdit}
              >
                {editing ? "Save Draft" : "Edit Before Sending"}
              </button>
            </div>
            <span className="font-mono text-[10px] text-[#DEC48E]">{scenario.crm}</span>
          </div>
        </div>
      </div>
    </div>
  );
}