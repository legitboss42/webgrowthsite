import Link from "next/link";
import WorkflowSandbox from "@/components/aiSetup/WorkflowSandbox";

/* First viewport of the approved AI Setup comp (mockup 03). Static server
   markup for the positioning column; the workflow sandbox is a client
   island whose first paint is also server rendered (scenario 0, the
   frozen comp state). Copy is verbatim from the comp except the sandbox
   draft price generalization; height is content driven, never viewport
   units. */
export default function AiSetupHero() {
  return (
    <section className="relative pb-20 pt-10 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="space-y-5 lg:col-span-5">
            {/* relative -top-px is a 1px optical nudge so the breadcrumb ink row
                lands on the comp's row (143); no layout effect on the column. */}
            <nav
              aria-label="Breadcrumb"
              className="relative -top-px flex items-center gap-2 font-mono text-[11px] text-[#A9B4C6]"
            >
              <Link href="/" className="hover:text-[#F4F6F9]">
                Home
              </Link>
              <span>/</span>
              <Link href="/services/" className="hover:text-[#F4F6F9]">
                Services
              </Link>
              <span>/</span>
              <span className="text-[#DEC48E]">AI Setup for Businesses</span>
            </nav>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89B62]/35 bg-[#0D1E33]/85 px-3.5 py-1.5">
              <span className="status-pulse h-2 w-2 rounded-full bg-[#DEC48E]" />
              <span className="font-mono text-[10.5px] font-medium tracking-wide text-[#DEC48E]">
                FLAGSHIP SERVICE / PRACTICAL BUSINESS AI
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.08] text-[#F4F6F9] sm:text-5xl xl:text-[3.05rem]">
              Practical <span className="text-gold-silk">AI Setup</span> for Small and Growing Businesses.
            </h1>

            <p className="text-base leading-relaxed text-[#A9B4C6] sm:text-[17px]">
              Start with one repetitive bottleneck in your business. Web Growth designs, builds, and
              connects practical AI workflows for WhatsApp replies, 24/7 bookings, inbox triage, and
              CRM follow-ups inside the tools you already use, with human approval built in.
            </p>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row">
              <Link
                href="/contact?service=ai-setup"
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-center text-sm font-semibold"
              >
                Book an AI Readiness Review -&gt;
              </Link>
              <Link
                href="#workflows"
                className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-sm font-semibold"
              >
                Explore Starter Workflows
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-2.5 border-t border-[#B89B62]/20 pt-5 text-xs text-[#A9B4C6] sm:grid-cols-3">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-[#DEC48E]">&#10003;</span>
                <span>Runs on Your Own Accounts</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-[#DEC48E]">&#10003;</span>
                <span>Human Approval Guardrails</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-[#DEC48E]">&#10003;</span>
                <span>Zero Technical Team Required</span>
              </div>
            </div>
          </div>

          {/* Right column: interactive AI Workflow Sandbox */}
          <div id="workflows" className="lg:col-span-7">
            <WorkflowSandbox />
          </div>
        </div>
      </div>
    </section>
  );
}