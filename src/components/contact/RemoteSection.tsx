import Link from "next/link";
import GlobePanel from "@/components/contact/GlobePanel";

/* Section 06.2 of the approved contact comp: remote collaboration copy on
   the left, the interactive dot-matrix globe on the right. Copy verbatim
   from the comp; internal links use Next Link. */
export default function RemoteSection() {
  return (
    <section className="wg-reveal py-16 lg:py-20">
      <div className="gold-divider mx-auto mb-14 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              Remote Collaboration
            </span>
            <h2 className="font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Built in Lagos. Serving Nigeria, the United Kingdom, and International SMBs.
            </h2>
            <p className="text-sm leading-relaxed text-[#A9B4C6] sm:text-base">
              Whether your business operates in Lagos (WAT), London (GMT/BST), or remotely
              across time zones, our review, build, and handover process runs cleanly over
              written specs, Loom walkthroughs, WhatsApp, and email.
            </p>
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <Link
                href="/website-design-lagos/"
                className="studio-glass flex items-center justify-between rounded-xl px-4 py-3.5 text-xs font-semibold text-[#F4F6F9] transition hover:border-[#DEC48E]"
              >
                <span>Website Design Lagos</span>
                <span className="font-mono text-[#DEC48E]">-&gt;</span>
              </Link>
              <Link
                href="/website-design-united-kingdom/"
                className="studio-glass flex items-center justify-between rounded-xl px-4 py-3.5 text-xs font-semibold text-[#F4F6F9] transition hover:border-[#DEC48E]"
              >
                <span>Website Design UK</span>
                <span className="font-mono text-[#DEC48E]">-&gt;</span>
              </Link>
            </div>
          </div>

          <div className="studio-glass border-beam rounded-3xl p-5 sm:p-6 lg:col-span-6">
            <div className="mb-2 flex items-center justify-between font-mono text-[10.5px]">
              <span className="text-[#DEC48E]">Lagos, NG (WAT) &lt;-&gt; London, UK (GMT)</span>
              <span className="text-[#A9B4C6]">Drag Globe to Rotate</span>
            </div>
            <div className="flex h-72 w-full items-center justify-center">
              <GlobePanel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}