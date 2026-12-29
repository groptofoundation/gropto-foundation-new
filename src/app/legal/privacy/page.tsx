import { ContentText } from "@/components/WebsiteContent";
import PublicLayout from "@/components/PublicLayout";
import content from "@/lib/website-content.json";

const privacyFields = content.find(({ id }) => id === "privacy")!.fields;
const sections = ["scope","information","payment","sharing","retention","security","rights"] as const;
const grievanceEmail = "grievance@groptofoundation.org";

export default function PrivacyPolicyPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gray-50 px-4 py-12 sm:py-20">
        <article className="mx-auto max-w-4xl space-y-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-12">
          <header>
            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Privacy Policy</h1>
            <p className="mt-2 text-sm text-gray-600"><ContentText field="privacy.updated" fallback="Updated 30 December 2026" /></p>
          </header>
          {sections.map((section) => {
            const fields = privacyFields.filter(({ id }) => id.startsWith(`privacy.${section}.`));
            const [heading, ...paragraphs] = fields;
            return (
              <section key={section} aria-labelledby={section} className="space-y-3">
                <h2 id={section} className="text-xl font-bold text-gray-900"><ContentText field={heading.id} fallback={heading.value} /></h2>
                {paragraphs.map((field) => (
                  <p key={field.id} className="text-sm leading-relaxed text-gray-700 sm:text-base"><ContentText field={field.id} fallback={field.value} /></p>
                ))}
                {section === "rights" && (
                  <a className="inline-block break-all text-sm font-semibold text-brand-700 underline" href={`mailto:${grievanceEmail}`}>{grievanceEmail}</a>
                )}
              </section>
            );
          })}
        </article>
      </div>
    </PublicLayout>
  );
}
