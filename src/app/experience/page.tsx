import type { Metadata } from "next";
import { BackHome } from "@/components/BackHome";
import { Rough } from "@/components/Rough";

export const metadata: Metadata = {
  title: "Experience | Jan Tai",
  description:
    "Jan Tai was the first hire and GTM lead at CBAMBOO, with internships at EY-Parthenon and Chief Tech Electronics.",
};

const results = [
  ["$7.8M", "in pipeline"],
  ["$300K", "in ARR"],
  ["3 to 10", "people on the team"],
];

const work = [
  "Joined as hire #1 when the company was 3 people with no revenue. When I left, it had raised $1.3M and grown to 10 people.",
  "Owned the full sales cycle (outbound strategy, demo playbooks, proposals, SOW templates) and led a sales team of 2.",
  "Generated $7.8M in pipeline and $300K in ARR across 30+ enterprise accounts, with ACVs from $6K to $100K.",
  "Designed and iterated the self-serve onboarding flow for the free tier, with 400+ activated users.",
  "Turned 120+ product demos into product requirements, designed the core analytics dashboard, and ran the feedback loop between customers and engineering.",
  "Ran the CRM and weekly analysis, turning 1,600+ sales interactions into insight for the team and for investor pitch decks.",
];

function CompanyLinks({ name, website, linkedin }: { name: string; website: string; linkedin?: string }) {
  const links = [
    { label: "website", href: website },
    { label: "LinkedIn", href: linkedin },
  ];
  return (
    <p className="mt-2 flex flex-wrap gap-x-6">
      {links.map(
        ({ label, href }) =>
          href && (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 font-hand text-xl leading-none text-[#80512f] underline decoration-wavy decoration-1 underline-offset-4"
            >
              <span className="sr-only">{name} </span>
              {label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ),
      )}
    </p>
  );
}

export default function ExperiencePage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-24 pt-8 sm:pt-12">
      <BackHome />
      <h1 data-page-heading tabIndex={-1} className="mt-10 font-hand text-5xl leading-none sm:text-7xl">
        Experience
      </h1>

      <section className="mt-12">
        <h2 className="font-hand text-4xl leading-none sm:text-5xl">CBAMBOO</h2>
        <p className="mt-3 font-hand text-2xl leading-tight">First hire, GTM lead</p>
        <p className="mt-1 opacity-75">Dec 2023 to Dec 2025, London</p>
        <CompanyLinks
          name="CBAMBOO"
          website="https://www.cbamboo.com/"
          linkedin="https://www.linkedin.com/company/cbamboo"
        />
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed">
          CBAMBOO is the carbon intelligence platform for CBAM, the EU&apos;s flagship trade policy. It lets
          enterprise importers measure, price, and optimize the carbon cost of their supply chains.
        </p>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
          {results.map(([figure, label], i) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-3 leading-tight">{label}</dt>
              <dd className="relative font-hand text-5xl leading-none">
                {figure}
                <svg
                  viewBox="0 0 160 8"
                  preserveAspectRatio="none"
                  className="absolute inset-x-0 -bottom-2 h-2 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <Rough seed={701 + i} d="M2 4 C50 1 110 7 158 3" stroke="#8a5a37" strokeWidth={4} />
                </svg>
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-9 max-w-[62ch] space-y-3 text-lg leading-relaxed">
          {work.map((item, i) => (
            <li key={item} className="relative pl-7">
              <svg
                viewBox="0 0 16 16"
                className="absolute left-0 top-[0.6em] w-3.5 overflow-visible"
                aria-hidden="true"
              >
                <Rough seed={711 + i} d="M1 8 L15 7" strokeWidth={3} />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-hand text-3xl leading-none">EY-Parthenon</h2>
        <p className="mt-2 font-hand text-xl leading-tight">
          Summer intern, Strategy and Transactions (Turnaround and Restructuring)
        </p>
        <p className="mt-1 opacity-75">Jun to Aug 2022, Hong Kong</p>
        <CompanyLinks
          name="EY-Parthenon"
          website="https://www.ey.com/en_gl/services/strategy"
          linkedin="https://www.linkedin.com/company/ey-parthenon"
        />
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">
          Supported resolution planning for global banks, audits for government entities, and corporate
          liquidations.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="font-hand text-3xl leading-none">Chief Tech Electronics</h2>
        <p className="mt-2 font-hand text-xl leading-tight">Marketing intern, technical marketing team</p>
        <p className="mt-1 opacity-75">Jul to Aug 2021, Hong Kong</p>
        <CompanyLinks name="Chief Tech Electronics" website="https://www.chief-tech.com/en/" />
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">
          Created B2B marketing content and tested sales pitches.
        </p>
      </section>
    </main>
  );
}
