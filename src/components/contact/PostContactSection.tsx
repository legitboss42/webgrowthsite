import { postContactSteps } from "@/lib/contact-data";

/* Section 06.3 of the approved contact comp: what happens after you reach
   out. Server-rendered cards; copy verbatim from the comp. */
export default function PostContactSection() {
  return (
    <section className="wg-reveal py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
          Zero Pushy Sales Scripts
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
          What Happens After You Reach Out
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {postContactSteps.map((step) => (
            <div key={step.title} className="studio-glass space-y-2.5 rounded-2xl p-6">
              <span className="font-mono text-xs text-[#DEC48E]">{step.step}</span>
              <h3 className="font-display text-lg font-bold text-[#F4F6F9]">{step.title}</h3>
              <p className="text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}