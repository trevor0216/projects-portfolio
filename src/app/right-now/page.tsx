import type { Metadata } from "next";
import { BackHome } from "@/components/BackHome";

export const metadata: Metadata = {
  title: "Right now | Jan Tai",
  description: "What Jan Tai is studying and looking for right now.",
};

export default function RightNowPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-24 pt-8 sm:pt-12">
      <BackHome />
      <h1 data-page-heading tabIndex={-1} className="mt-10 font-hand text-5xl leading-none sm:text-7xl">
        Right now
      </h1>
      <div className="mt-8 max-w-[58ch] space-y-5 text-xl leading-relaxed">
        <p>
          I&apos;m at Carnegie Mellon&apos;s Heinz College doing the MISM (Master of Information Systems
          Management), graduating December 2027. Coursework this fall: database management (SQL), Python for
          software development, generative AI lab, and product strategy.
        </p>
        <p>
          I&apos;m looking for summer 2027 internships across product, GTM, and product marketing. If
          you&apos;re building something interesting, I&apos;d rather show you what I&apos;ve done than send
          you a PDF.
        </p>
      </div>
    </main>
  );
}
