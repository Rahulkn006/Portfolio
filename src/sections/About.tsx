
import { ArrowDownRight } from "lucide-react";

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080808] px-7 pt-20 pb-24 text-white md:px-12 md:pt-24 md:pb-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section label */}
        <div className="mb-12 flex items-center gap-4">
          <span className="h-[3px] w-10 bg-red-600" />
          <span className="font-[IBM_Plex_Mono] text-xs tracking-[0.4em] text-neutral-400">
            GET TO KNOW ME
          </span>
        </div>

        {/* Main content */}
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">

          {/* Left column */}
          <div>
            <p className="mb-5 font-[IBM_Plex_Mono] text-sm uppercase tracking-[0.25em] text-neutral-500">
              01 / About
            </p>

            <h2 className="font-[Manrope] text-6xl font-extrabold leading-[0.95] tracking-[-0.065em] md:text-8xl">
              Beyond
              <br />
              the <span className="text-neutral-500">Code.</span>
            </h2>

            {/* Glass sculpture visual */}
            <div className="about-visual mt-8">
              <img
                src="/about-glass-stack.png"
                width={1536}
                height={1024}
                alt="Abstract glass sculpture representing code, data and intelligence"
                loading="lazy"
                decoding="async"
                className="block h-auto w-full max-w-[520px] object-contain"
              />
            </div>

            <div className="mt-8 flex items-center gap-3 text-sm text-neutral-500">
              <ArrowDownRight size={18} />
              <span className="font-[Cormorant_Garamond] text-lg">
                My background & approach
              </span>
            </div>
          </div>

          {/* Right column — About content */}
          <div className="max-w-2xl space-y-7 font-[Inter] text-base leading-[1.9] text-neutral-400 md:text-lg">
            <p>
              I'm Rahul K N, a developer with a background in Data Science
              and Artificial Intelligence and a passion for building
              meaningful digital products.
            </p>

            <p>
              My journey spans Full Stack Development, Data Analytics,
              Machine Learning and Generative AI. I've explored data-driven
              projects, predictive modelling, Power BI dashboards and
              AI-powered applications, along with gaining practical
              experience as an AI Full Stack Intern at Ollasoftware.
            </p>

            <p>
              Currently, I'm strengthening my skills in React, TypeScript,
              Node.js and backend development while continuing to explore
              AI and data technologies.
            </p>

            <p>
              I'm curious by nature, enjoy solving real-world problems,
              and aim to become a well-rounded Full Stack Developer who
              can combine software engineering, data and AI to build
              impactful products.
            </p>
          </div>
        </div>

        {/* Bottom information */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3 md:mt-14">
          <div>
            <p className="font-[IBM_Plex_Mono] text-xs tracking-[0.2em] text-neutral-600">
              EDUCATION
            </p>
            <p className="mt-3 font-[Manrope] text-lg font-semibold text-neutral-200">
              BCA — Data Science & AI
            </p>
          </div>

          <div>
            <p className="font-[IBM_Plex_Mono] text-xs tracking-[0.2em] text-neutral-600">
              GRADUATION
            </p>
            <p className="mt-3 font-[Manrope] text-lg font-semibold text-neutral-200">
              2026
            </p>
          </div>

          <div>
            <p className="font-[IBM_Plex_Mono] text-xs tracking-[0.2em] text-neutral-600">
              ACADEMIC PERFORMANCE
            </p>
            <p className="mt-3 font-[Manrope] text-lg font-semibold text-neutral-200">
              8.0 / 10 CGPA
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
