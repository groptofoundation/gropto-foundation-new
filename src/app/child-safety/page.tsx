import type { Metadata } from "next";
import Link from "next/link";
import PublicLayout from "@/components/PublicLayout";

export const metadata: Metadata = {
  title: "Child Safety Standards | Gropto Foundation",
  description: "Gropto Foundation's standards against child sexual abuse and exploitation and how to report a concern.",
  alternates: { canonical: "https://groptofoundation.org/child-safety" },
};

const contactEmail = "grievance@groptofoundation.org";

export default function ChildSafetyPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-[#FBF7F0] px-4 py-10 sm:px-8 sm:py-16">
        <article className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#E9E1D6] bg-white shadow-sm">
          <header className="bg-[#0D1B2A] px-6 py-8 text-white sm:px-10 sm:py-12">
            <p className="text-sm font-semibold text-[#FFB491]">Gropto Foundation</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">Child Safety Standards</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
              These standards apply to the Gropto Foundation Android app, website, and interactions through our forms and services.
            </p>
          </header>

          <div className="space-y-8 px-6 py-7 text-sm leading-relaxed text-slate-700 sm:px-10 sm:py-10 sm:text-base">
            <section aria-labelledby="prohibited" className="space-y-3">
              <h2 id="prohibited" className="text-xl font-bold text-[#0D1B2A]">Prohibited conduct</h2>
              <p>
                Gropto Foundation prohibits child sexual abuse and exploitation (CSAE). For these standards, a child is anyone under 18.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Creating, requesting, sharing, or linking to child sexual abuse material (CSAM).</li>
                <li>Grooming, sexual solicitation, coercion, or threatening a child, including attempts to move an interaction to another service for exploitation.</li>
                <li>Trafficking or otherwise facilitating the sexual exploitation of a child.</li>
              </ul>
            </section>

            <section aria-labelledby="report" className="space-y-3 rounded-2xl bg-[#FBF7F0] p-5">
              <h2 id="report" className="text-xl font-bold text-[#0D1B2A]">Report a child safety concern</h2>
              <p>
                Use <Link href="/contact" className="font-semibold text-brand-700 underline">Contact</Link> and write ?Child safety concern? in the subject, or email the Foundation at{" "}
                <a href={`mailto:${contactEmail}?subject=Child%20safety%20concern`} className="break-all font-semibold text-brand-700 underline">{contactEmail}</a>.
              </p>
              <p>Describe the concern and include the page or programme name, date, or relevant link if available. Do not attach or forward suspected abuse material.</p>
              <p>If a child is in immediate danger, contact local emergency services or law enforcement.</p>
            </section>

            <section aria-labelledby="response" className="space-y-3">
              <h2 id="response" className="text-xl font-bold text-[#0D1B2A]">How we respond</h2>
              <p>
                We review reports, restrict access to or remove violating material within our control, and may restrict or suspend access for people who violate these standards.
                We handle reports discreetly and refer confirmed CSAM to the appropriate regional or national authority in accordance with applicable law.
              </p>
            </section>
          </div>
        </article>
      </div>
    </PublicLayout>
  );
}
