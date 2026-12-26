
import { useRef, type PointerEvent } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    contentRef.current?.style.setProperty("--pointer-x", `${x * -12}px`);
    contentRef.current?.style.setProperty("--pointer-y", `${y * -8}px`);
    portraitRef.current?.style.setProperty("--pointer-x", `${x * 25}px`);
    portraitRef.current?.style.setProperty("--pointer-y", `${y * 18}px`);
    portraitRef.current?.style.setProperty("--rotate-x", `${y * -12}deg`);
    portraitRef.current?.style.setProperty("--rotate-y", `${x * 16}deg`);
  };

  const resetPointer = () => {
    contentRef.current?.style.setProperty("--pointer-x", "0px");
    contentRef.current?.style.setProperty("--pointer-y", "0px");
    portraitRef.current?.style.setProperty("--pointer-x", "0px");
    portraitRef.current?.style.setProperty("--pointer-y", "0px");
    portraitRef.current?.style.setProperty("--rotate-x", "0deg");
    portraitRef.current?.style.setProperty("--rotate-y", "0deg");
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-4 px-7 pb-8 pt-16 md:grid-cols-2 md:px-12">

        {/* Introduction */}
        <div ref={contentRef} className="hero-copy relative z-10">
          <div className="mb-8 flex items-center gap-5">
            <span className="h-[3px] w-11 bg-red-600" />

           <span className="font-[IBM_Plex_Mono] text-xs font-medium tracking-[0.2em]">
             FULL STACK DEVELOPER
           </span>
          </div>

          <h1 className="font-[Manrope] text-[clamp(3rem,8vw,7.5rem)] font-extrabold leading-[0.95] tracking-[-0.075em]">
            RAHUL K N
          </h1>

          <p className="mt-7 max-w-xl font-[Cormorant_Garamond] text-xl font-medium leading-relaxed text-neutral-300 sm:text-2xl md:text-3xl">
            I build modern web applications, data-driven solutions
            and AI-powered products.
          </p>

          {/* Hero actions */}
          <div className="mt-9 flex flex-wrap items-center gap-3">

            {/* Primary action */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-[#B18A5A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D1AD7B] hover:shadow-[0_10px_30px_rgba(177,138,90,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B18A5A]"
            >
              Contact Me
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            {/* Secondary action */}
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B18A5A] hover:bg-white/[0.04] hover:text-[#D1AD7B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B18A5A]"
            >
              View Selected Work
              <ArrowUpRight
                size={16}
                className="text-[#B18A5A] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

          </div>
        </div>

        {/* Interactive portrait */}
        <div
          className="relative flex h-[70vh] min-h-[420px] items-end justify-center md:h-[84vh]"
          style={{ perspective: "1200px" }}
        >
          <img
            ref={portraitRef}
            src="/rahul-portrait.png"
            width={1287}
            height={1222}
            alt="Rahul K N wearing a black blazer"
            draggable={false}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full select-none object-contain object-bottom"
            style={{ transformOrigin: "center bottom" }}
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-20 left-7 flex items-center gap-5 text-[10px] tracking-[0.3em] text-neutral-400 transition-colors hover:text-[#D1AD7B] md:bottom-16 md:left-12"
      >
        SCROLL TO EXPLORE
        <span className="h-px w-16 bg-neutral-500" />
        <ArrowDown size={15} />
      </a>

      {/* Side indicator */}
      <div className="absolute right-[5%] top-1/2 hidden h-48 w-px bg-neutral-700 md:block">
        <span className="absolute left-[-3px] top-0 h-1.5 w-1.5 animate-bounce rounded-full bg-white" />
      </div>
    </section>
  );
}

export default Hero;
