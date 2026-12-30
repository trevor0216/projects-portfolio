import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BackHome } from "@/components/BackHome";
import { Rough } from "@/components/Rough";

export const metadata: Metadata = {
  title: "Education | Jan Tai",
  description: "What Jan Tai studies at Carnegie Mellon, and where he studied before.",
};

function Part({ title, doodle, children }: { title: string; doodle: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-14 grid items-center gap-x-10 gap-y-4 sm:grid-cols-[150px_1fr]">
      <svg viewBox="0 0 150 110" className="w-[130px] overflow-visible sm:w-full" aria-hidden="true">
        {doodle}
      </svg>
      <div>
        <h2 className="text-balance font-hand text-3xl leading-none">{title}</h2>
        <p className="mt-3 max-w-[58ch] text-lg leading-relaxed">{children}</p>
      </div>
    </section>
  );
}

export default function EducationPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-24 pt-8 sm:pt-12">
      <BackHome />
      <h1
        data-page-heading
        tabIndex={-1}
        className="mt-10 text-balance font-hand text-5xl leading-none sm:text-6xl"
      >
        What is Information Systems Management?
      </h1>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed">
        It&apos;s about making technology work for a business: understanding the problem, choosing or building
        the right system, and getting people to use it. Jan is doing the master&apos;s at Carnegie
        Mellon&apos;s Heinz College and graduates in December 2027.
      </p>

      <Part
        title="Part tech, part business"
        doodle={
          <>
            <Rough draw={0.2} seed={601} d="M14 14 L104 11 L106 74 L13 76Z" fill="#fffdf8" />
            <Rough draw={0.5} seed={602} d="M2 88 L118 86" strokeWidth={5} />
            <Rough draw={0.7} seed={603} d="M42 32 L28 44 L43 56 M74 31 L90 43 L75 56 M64 28 L54 60" />
            <Rough draw={0.9} seed={604} d="M112 58 L146 57 L147 100 L111 101Z" fill="#8a5a37" />
            <Rough draw={1.1} seed={605} d="M121 57 L122 46 L137 46 L137 57 M111 76 L147 75" />
          </>
        }
      >
        The program mixes software, data and analytics with strategy, finance and communication. Students
        learn how systems are built and how to decide whether they&apos;re worth building.
      </Part>

      <Part
        title="Practice on real problems"
        doodle={
          <>
            <Rough draw={0.2} seed={611} d="M8 100 L142 98 M12 100 L10 8" />
            <Rough draw={0.4} seed={612} d="M26 98 L26 72 L46 72 L46 98Z" fill="#fffdf8" />
            <Rough draw={0.6} seed={613} d="M60 98 L60 54 L80 54 L80 98Z" fill="#8a5a37" />
            <Rough draw={0.8} seed={614} d="M94 98 L94 34 L114 34 L114 98Z" fill="#231f1c" />
            <Rough draw={1} seed={615} d="M22 52 C50 46 80 34 122 10 M106 8 L123 9 L117 25" />
          </>
        }
      >
        The degree includes a capstone project, where students solve a problem for a real client.
      </Part>

      <Part
        title="Why it fits GTM engineering and operations"
        doodle={
          <>
            <Rough draw={0.2} seed={621} d="M10 12 L112 10 L72 54 L72 88 L52 98 L52 55Z" fill="#fffdf8" />
            <Rough draw={0.6} seed={622} d="M27 28 L95 27" strokeWidth={2.5} />
            <Rough draw={0.8} seed={623} d="M86 78 C104 74 112 76 134 76 M122 64 L136 76 L123 89" />
          </>
        }
      >
        Those jobs are the same mix. Someone has to connect the tools a sales team uses, keep the data clean,
        automate the repetitive steps, and check that it all helps the business.
      </Part>

      <p className="mt-10">
        <a
          href="https://www.heinz.cmu.edu/programs/information-systems-management-master/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-hand text-2xl underline decoration-wavy decoration-1 underline-offset-8"
        >
          Read about the program at CMU<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>

      <section className="mt-20">
        <h2 className="font-hand text-4xl leading-none sm:text-5xl">Before Carnegie Mellon</h2>
        <ul className="mt-8 space-y-9">
          <li>
            <h3 className="font-hand text-3xl leading-none">University of Exeter</h3>
            <p className="mt-2 text-lg leading-relaxed">BSc Economics and Politics</p>
            <p className="opacity-75">2020 to 2023, UK</p>
          </li>
          <li>
            <h3 className="font-hand text-3xl leading-none">London School of Economics</h3>
            <p className="mt-2 text-lg leading-relaxed">
              Alternative Investments summer school: venture capital, private equity and hedge funds
            </p>
            <p className="opacity-75">2021, London</p>
          </li>
        </ul>
      </section>
    </main>
  );
}
