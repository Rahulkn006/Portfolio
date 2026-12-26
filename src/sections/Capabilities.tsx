
import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Code2,
  BarChart3,
  BrainCircuit,
  Sparkles,
  Database,
  ArrowUpRight,
} from "lucide-react";

import "./Capabilities.css";

type Capability = {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  projects: string[];
  icon: LucideIcon;
};

const capabilities: Capability[] = [
  {
    id: "fullstack",
    number: "01",
    title: "Full Stack Development",
    description:
      "Building responsive interfaces and connecting them with backend services and APIs.",
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "REST APIs",
      "Prisma",
    ],
    projects: ["AI Productivity Hub", "AI Resume Builder", "GitNews"],
    icon: Code2,
  },
  {
    id: "analytics",
    number: "02",
    title: "Data Analytics & BI",
    description:
      "Turning raw data into meaningful insights through analysis and visual reporting.",
    technologies: [
      "Python",
      "SQL",
      "Power BI",
      "Excel",
      "Pandas",
      "NumPy",
      "DAX",
    ],
    projects: ["Disney+ Hotstar Dashboard", "GlobeTrack"],
    icon: BarChart3,
  },
  {
    id: "machine-learning",
    number: "03",
    title: "Machine Learning",
    description:
      "Exploring predictive models, deep learning and computer vision applications.",
    technologies: [
      "Python",
      "Scikit-learn",
      "TensorFlow",
      "EfficientNet",
      "OpenCV",
      "Random Forest",
      "Deep Learning",
    ],
    projects: ["SkinProNet", "GlobeTrack"],
    icon: BrainCircuit,
  },
  {
    id: "generative-ai",
    number: "04",
    title: "Generative AI",
    description:
      "Working with language models and AI-powered workflows to build useful applications.",
    technologies: [
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "Groq",
      "Gemini",
      "OpenRouter",
      "AI API Integration",
    ],
    projects: ["DocuMind AI", "AI Productivity Hub", "AI Resume Builder"],
    icon: Sparkles,
  },
  {
    id: "data-engineering",
    number: "05",
    title: "Data Engineering",
    description:
      "Working with data processing concepts and pipelines for structured information.",
    technologies: [
      "Apache Spark",
      "PySpark",
      "ETL Concepts",
      "Data Processing",
      "JSON",
      "CSV",
      "Data Pipelines",
    ],
    projects: ["GlobeTrack"],
    icon: Database,
  },
];

export default function Capabilities() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeCapability = capabilities.find(
    (capability) => capability.id === activeId
  );

  return (
    <section
      id="capabilities"
      className="relative bg-[#080808] px-5 py-24 text-[#F2EFE9] sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#B18A5A]">
            03 / Capabilities
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
              Areas I've
              <br />
              <span className="font-normal text-[#B18A5A]">
                explored & built.
              </span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-white/50">
              Five areas that shape my technical journey. Open a door to
              explore the technologies and projects behind each one.
            </p>
          </div>
        </div>

        {/* Five interactive doors */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {capabilities.map((capability) => {
            const Icon = capability.icon;
            const isActive = activeId === capability.id;

            return (
              <button
                key={capability.id}
                type="button"
                onClick={() =>
                  setActiveId(isActive ? null : capability.id)
                }
                aria-expanded={isActive}
                className={`capability-door group w-full text-left ${
                  isActive ? "is-open" : ""
                }`}
              >
                <div className="door-frame relative">

                  {/* Door surface */}
                  <div className="door-face relative flex h-[290px] flex-col justify-between overflow-hidden border border-[#8C704C]/40 bg-gradient-to-br from-[#24211D] via-[#151413] to-[#0C0C0C] p-5 shadow-xl">

                    {/* Decorative door lines */}
                    <div className="pointer-events-none absolute inset-3 border border-[#B18A5A]/20" />
                    <div className="pointer-events-none absolute inset-x-7 top-1/2 border-t border-[#B18A5A]/20" />

                    <div className="relative z-10 flex items-start justify-between">
                      <span className="text-xs tracking-[0.2em] text-[#B18A5A]">
                        {capability.number}
                      </span>

                      <Icon
                        size={23}
                        strokeWidth={1.3}
                        className="text-[#C19A69]/80 transition-colors duration-300 group-hover:text-[#E4C69D]"
                      />
                    </div>

                    <div className="relative z-10 pr-5">
                      <h3 className="text-xl font-medium leading-snug">
                        {capability.title}
                      </h3>

                      <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/40">
                        {isActive ? "Selected" : "Explore"}
                      </p>
                    </div>

                    {/* Door handle */}
                    <div className="door-handle absolute right-4 top-1/2 z-10 h-12 w-1.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#E2C69D] via-[#9C754A] to-[#60472D] shadow-lg" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                        {isActive ? "Close door" : "Open door"}
                      </span>

                      <ArrowUpRight
                        size={15}
                        className="text-[#B18A5A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Details revealed after clicking a door */}
        {activeCapability && (
          <div className="mt-8 border border-[#B18A5A]/30 bg-[#121110] p-6 sm:p-9">

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#B18A5A]">
                  {activeCapability.number} / Exploration
                </p>

                <h3 className="text-2xl font-light sm:text-3xl">
                  {activeCapability.title}
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">
                  {activeCapability.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="self-start text-xs uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-[#D0A878]"
              >
                Close ×
              </button>
            </div>

            <div className="mt-9 grid gap-8 md:grid-cols-2">

              <div>
                <h4 className="mb-4 text-xs uppercase tracking-[0.25em] text-[#B18A5A]">
                  Technologies
                </h4>

                <div className="flex flex-wrap gap-2">
                  {activeCapability.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/70"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-4 text-xs uppercase tracking-[0.25em] text-[#B18A5A]">
                  Related Projects
                </h4>

                <div className="space-y-3">
                  {activeCapability.projects.map((project) => (
                    <div
                      key={project}
                      className="flex items-center justify-between border-b border-white/10 pb-3 text-sm text-white/75"
                    >
                      {project}
                      <ArrowUpRight
                        size={15}
                        className="text-[#B18A5A]"
                      />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
