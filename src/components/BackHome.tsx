import { Rough } from "./Rough";
import { SwirlLink } from "./SwirlTransition";

export function BackHome() {
  return (
    <SwirlLink
      href="/"
      reverse
      className="group inline-flex items-center gap-2 py-2 font-hand text-2xl leading-none"
    >
      <svg
        viewBox="0 0 64 40"
        className="w-12 overflow-visible transition-transform duration-200 group-hover:-translate-x-1"
        aria-hidden="true"
      >
        <Rough seed={211} d="M58 24 C44 10 26 12 8 22" strokeWidth={3} />
        <Rough seed={212} d="M22 8 L7 22 L25 32" strokeWidth={3} />
      </svg>
      back home
    </SwirlLink>
  );
}
