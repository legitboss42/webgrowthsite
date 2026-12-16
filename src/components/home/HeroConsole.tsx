"use client";

import { useEffect, useRef, useState } from "react";
import OrbCanvas, { type OrbCanvasHandle } from "@/components/home/OrbCanvas";

type Workflow = {
  avatar: string;
  name: string;
  channel: string;
  customer: string;
  ai: string;
  calDay: string;
  slotText: string;
  service: string;
  scope: string;
  time: string;
};

/* Demo UI only: scripted conversations that read as the product's live
   workspace. The $3,500 style demo price was removed; scope names stay honest. */
const workflows: Workflow[] = [
  {
    avatar: "AO",
    name: "Amara Okafor",
    channel: "WhatsApp Business / Lagos Clinic",
    customer:
      "Hello, we run a medical clinic in Lekki and want to know your consultation fee and if Thursday afternoon is open.",
    ai: "Hello Amara! Our initial consultation is within our standard clinic range, and Thursday at 14:00 WAT is open. I have reserved that slot provisionally and logged your details for our coordinator to confirm.",
    calDay: "Thu 17 Dec",
    slotText: "14:00",
    service: "Clinic Consultation",
    scope: "Standard Tier",
    time: "Thu 14:00 WAT",
  },
  {
    avatar: "JH",
    name: "James Harrison",
    channel: "Website Chat / UK Service Firm",
    customer:
      "Hi, our website is slow on mobile and we miss enquiries over the weekend. Can we book a website and AI review?",
    ai: "Hi James, yes. We can review your site speed, SEO structure, and weekend enquiry flow together. I have locked Friday at 11:00 GMT on our calendar and sent the invite to your inbox.",
    calDay: "Fri 18 Dec",
    slotText: "11:00",
    service: "Website & AI Review",
    scope: "Growth Tier",
    time: "Fri 11:00 GMT",
  },
  {
    avatar: "WG",
    name: "Academy Pipeline",
    channel: "CRM & Content Sync / Internal",
    customer:
      "New SEO guide published: Small Business Website Maintenance Plans. Stage social drafts and tag CRM follow ups.",
    ai: "Done. Platform specific drafts for Facebook, Instagram, and TikTok are staged in your approval queue, and active maintenance leads in the CRM have been tagged.",
    calDay: "Mon 21 Dec",
    slotText: "09:30",
    service: "Content & CRM Sync",
    scope: "Internal Workflow",
    time: "Mon 09:30 WAT",
  },
];

const tabs = ["WhatsApp & Web AI", "24/7 AI Booking", "CRM & Content Sync"];

const tabClass = (active: boolean) =>
  [
    "rounded-lg px-3.5 py-2 text-xs font-medium transition",
    active
      ? "border border-[#DEC48E]/50 bg-[#132E4D] text-[#DEC48E]"
      : "border border-transparent bg-white/[0.03] text-[#A9B4C6] hover:text-[#F4F6F9]",
  ].join(" ");

const slotClass = (booked: boolean) =>
  [
    "rounded-lg px-2 py-1.5 text-center transition-all duration-500",
    booked
      ? "border border-[#DEC48E]/70 bg-[#132E4D] text-[#DEC48E] shadow-[0_0_16px_rgba(222,196,142,0.28)]"
      : "border border-white/[0.05] bg-white/[0.03] text-[#A9B4C6]",
  ].join(" ");

const crmBadgeClass = (logged: boolean) =>
  [
    "rounded-full px-2 py-0.5 font-mono text-[9.5px] transition-all duration-500",
    logged
      ? "border border-[#DEC48E]/50 bg-[#B89B62]/20 text-[#DEC48E]"
      : "border border-white/[0.1] bg-white/[0.06] text-[#A9B4C6]",
  ].join(" ");

export default function HeroConsole() {
  /* The server render ships workflow 0 fully resolved so the HTML carries the
     content; the client island then restarts the stream when motion is allowed. */
  const [activeTab, setActiveTab] = useState(0);
  const [wf, setWf] = useState<Workflow>(workflows[0]);
  const [showTyping, setShowTyping] = useState(false);
  const [showAiBubble, setShowAiBubble] = useState(true);
  const [aiText, setAiText] = useState(workflows[0].ai);
  const [booked, setBooked] = useState(true);
  const [crmLogged, setCrmLogged] = useState(true);

  const orbRef = useRef<OrbCanvasHandle>(null);
  const timersRef = useRef<number[]>([]);
  const lockedRef = useRef(false);
  const activeRef = useRef(0);
  const runRef = useRef<(idx: number) => void>(() => {});

  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clearTimers = () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };

    const applyStatic = (workflow: Workflow) => {
      setWf(workflow);
      setShowTyping(false);
      setShowAiBubble(true);
      setAiText(workflow.ai);
      setBooked(true);
      setCrmLogged(true);
    };

    const run = (idx: number) => {
      clearTimers();
      activeRef.current = idx;
      setActiveTab(idx);
      orbRef.current?.pulse(1);

      const workflow = workflows[idx];
      setWf(workflow);
      setBooked(false);
      setCrmLogged(false);

      if (reduceQuery.matches) {
        applyStatic(workflow);
        return;
      }

      setShowAiBubble(false);
      setAiText("");
      setShowTyping(true);

      timersRef.current.push(
        window.setTimeout(() => {
          setShowTyping(false);
          setShowAiBubble(true);
          orbRef.current?.pulse(0.85);

          const words = workflow.ai.split(" ");
          let wordIndex = 0;
          const nextWord = () => {
            if (wordIndex < words.length) {
              setAiText((current) => (wordIndex === 0 ? words[0] : `${current} ${words[wordIndex]}`));
              wordIndex += 1;
              timersRef.current.push(window.setTimeout(nextWord, 34));
            } else {
              setBooked(true);
              setCrmLogged(true);
            }
          };
          nextWord();
        }, 850),
      );

      if (!lockedRef.current) {
        timersRef.current.push(
          window.setTimeout(() => run((idx + 1) % workflows.length), 8000),
        );
      }
    };

    runRef.current = run;
    run(0);

    const onMotionChange = () => {
      if (reduceQuery.matches) {
        clearTimers();
        applyStatic(workflows[activeRef.current]);
      }
    };
    reduceQuery.addEventListener("change", onMotionChange);

    return () => {
      clearTimers();
      reduceQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  const selectTab = (idx: number) => {
    lockedRef.current = true;
    runRef.current(idx);
  };

  return (
    <div className="studio-glass border-beam overflow-hidden rounded-2xl shadow-[0_36px_90px_-24px_rgba(0,0,0,0.96)]">
      {/* Console header with the fluid orb */}
      <div className="flex items-center justify-between gap-4 border-b border-[#B89B62]/20 bg-[#0A0F18]/90 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3.5">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#DEC48E]/40 bg-[#05070A] shadow-[0_0_24px_rgba(184,155,98,0.28)]">
            <OrbCanvas ref={orbRef} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold text-[#F4F6F9]">
                Web Growth AI Operations Console
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-[#DEC48E]/40 bg-[#132E4D]/90 px-2 py-0.5 font-mono text-[9.5px] text-[#DEC48E] sm:inline-flex">
                <span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#DEC48E]" />
                Active
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2.5">
              <span className="font-mono text-[10px] text-[#A9B4C6]">Acoustic &amp; Intent Stream</span>
              <div className="flex h-3.5 items-center gap-[2.5px]" aria-hidden="true">
                <span className="wave-bar h-2 w-[2px] rounded-full bg-[#B89B62]" style={{ animationDelay: "0s" }} />
                <span className="wave-bar h-3.5 w-[2px] rounded-full bg-[#DEC48E]" style={{ animationDelay: "0.12s" }} />
                <span className="wave-bar h-2.5 w-[2px] rounded-full bg-[#B89B62]" style={{ animationDelay: "0.24s" }} />
                <span className="wave-bar h-3.5 w-[2px] rounded-full bg-[#DEC48E]" style={{ animationDelay: "0.36s" }} />
                <span className="wave-bar h-2 w-[2px] rounded-full bg-[#DEC48E]" style={{ animationDelay: "0.48s" }} />
                <span className="wave-bar h-3 w-[2px] rounded-full bg-[#B89B62]" style={{ animationDelay: "0.6s" }} />
                <span className="wave-bar h-2 w-[2px] rounded-full bg-[#B89B62]" style={{ animationDelay: "0.72s" }} />
              </div>
            </div>
          </div>
        </div>
        <div className="hidden items-center gap-1.5 sm:flex">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DEC48E]/80" />
        </div>
      </div>

      {/* Workflow tabs */}
      <div
        className="flex flex-wrap gap-2 border-b border-white/[0.06] bg-[#05070A]/75 px-4 pb-2.5 pt-3"
        role="tablist"
        aria-label="Live Business AI Workflows"
      >
        {tabs.map((label, idx) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`hero-workspace-tab-${idx}`}
            aria-selected={activeTab === idx}
            aria-controls="hero-workspace-panel"
            onClick={() => selectTab(idx)}
            className={tabClass(activeTab === idx)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Console body */}
      <div
        id="hero-workspace-panel"
        role="tabpanel"
        aria-labelledby={`hero-workspace-tab-${activeTab}`}
        className="grid grid-cols-1 divide-y divide-white/[0.07] md:grid-cols-12 md:divide-x md:divide-y-0"
      >
        {/* Live chat stream */}
        <div className="flex min-h-[330px] flex-col justify-between bg-[#070B12] p-4 sm:p-5 md:col-span-7">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DEC48E]/45 bg-[#132E4D] font-display text-xs font-bold text-[#DEC48E]">
                  {wf.avatar}
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F4F6F9]">{wf.name}</div>
                  <div className="font-mono text-[10px] text-[#A9B4C6]">{wf.channel}</div>
                </div>
              </div>
              <span className="font-mono text-[10px] text-[#A9B4C6]">20:14</span>
            </div>

            <div className="mt-4 space-y-3.5">
              <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-white/[0.07] bg-[#0A0F18] px-3.5 py-2.5">
                <p className="text-xs leading-relaxed text-[#F4F6F9] sm:text-[13px]">{wf.customer}</p>
                <div className="mt-1 text-right font-mono text-[9.5px] text-[#A9B4C6]">20:14</div>
              </div>

              {showTyping ? (
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tr-sm border border-[#B89B62]/35 bg-[#132E4D]/75 px-3.5 py-2.5">
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#DEC48E]" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#DEC48E]" style={{ animationDelay: "0.15s" }} />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#DEC48E]" style={{ animationDelay: "0.3s" }} />
                </div>
              ) : null}

              <div
                className={[
                  "ml-auto max-w-[94%] rounded-2xl rounded-tr-sm border border-[#DEC48E]/40 bg-gradient-to-br from-[#132E4D]/95 to-[#0D1E33]/95 px-3.5 py-2.5 shadow-lg",
                  showAiBubble ? "" : "hidden",
                ].join(" ")}
              >
                <p className="text-xs leading-relaxed text-[#F4F6F9] sm:text-[13px]">{aiText}</p>
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-1.5">
                  <span className="rounded border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 font-mono text-[9.5px] text-[#DEC48E]">
                    Human Approval Ready
                  </span>
                  <span className="font-mono text-[9.5px] text-[#DEC48E]">20:14 &#10003;&#10003;</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar and CRM sync */}
        <div className="flex flex-col justify-between gap-4 bg-[#0A0F18]/95 p-4 sm:p-5 md:col-span-5">
          <div className="space-y-3.5">
            <div className="rounded-xl border border-white/[0.08] bg-[#05070A] p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A9B4C6]">Calendar Slot</span>
                <span className="font-mono text-[10px] text-[#DEC48E]">{wf.calDay}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
                <div className={slotClass(false)}>11:00</div>
                <div className={slotClass(booked)}>{wf.slotText}</div>
                <div className={slotClass(false)}>16:30</div>
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#05070A] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#A9B4C6]">CRM Sync</span>
                <span className={crmBadgeClass(crmLogged)}>
                  {crmLogged ? "Qualified & Logged" : "New Enquiry"}
                </span>
              </div>
              <div className="space-y-1.5 text-[11px]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#A9B4C6]">Service</span>
                  <span className="text-right font-medium text-[#F4F6F9]">{wf.service}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#A9B4C6]">Scope</span>
                  <span className="text-right font-medium text-[#F4F6F9]">{wf.scope}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#A9B4C6]">Scheduled</span>
                  <span className="text-right font-medium text-[#DEC48E]">{wf.time}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3 font-mono text-[10px] text-[#A9B4C6]">
            <span>Reply under 15 sec</span>
            <span className="text-[#DEC48E]">CRM + Calendar Synced</span>
          </div>
        </div>
      </div>
    </div>
  );
}