import { frameworkSteps } from "@/lib/portfolio-data";

/* Decision framework from the approved portfolio comp (mockup 05). The
   progress-sweep hairline is a pure CSS animation disabled under
   prefers-reduced-motion in globals.css, so this stays a server component. */
export default function FrameworkSection() {
  return (
    <section className="wg-reveal py-16 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
          OUR DECISION FRAMEWORK
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
          How Every Project Is Shaped
        </h2>

        <div className="relative mb-6 mt-10 hidden h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08] lg:block">
          <div className="progress-sweep absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#DEC48E] to-transparent" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
          {frameworkSteps.map((step) => (
            <div key={step.index} className="studio-glass space-y-2 rounded-2xl p-6">
              <span className="font-mono text-xs text-[#DEC48E]">{step.index}</span>
              <h3 className="font-display text-lg font-bold text-[#F4F6F9]">{step.title}</h3>
              <p className="text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}