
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

const projectSources: Record<string, string> = {
  "AI Productivity Hub": "https://github.com/Rahulkn006/AI-Productivity-Hub",
  "AI Resume Builder": "https://github.com/Rahulkn006/Ai-resume-builder",
  GitNews: "https://github.com/Rahulkn006/gitnews",
  "Disney+ Hotstar Dashboard":
    "https://github.com/Rahulkn006/power-bi-dashboard/tree/main/hotstar%20project%20dash",
  GlobeTrack:
    "https://github.com/Rahulkn006/Real-Time-Logistics-Intelligence",
};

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

            <p className="max-w-sm text-sm leading-7 text-white/55">
              Five areas across product development, AI and data. Open a topic
              to see the tools and related projects.
            </p>
          </div>
        </div>

        {/* Capability overview */}
        <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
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
                aria-controls="capability-details"
                className={`group min-h-[230px] bg-[#0d0d0c] p-6 text-left transition-colors hover:bg-[#14120f] sm:p-7 ${isActive ? "bg-[#17130e]" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#B18A5A]">
                    {capability.number}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B18A5A]/25 text-[#D1AD7B] transition-colors group-hover:bg-[#B18A5A]/10">
                    <Icon size={19} strokeWidth={1.5} />
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-medium leading-snug">
                  {capability.title}
                </h3>
                <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-white/55">
                  {capability.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#B18A5A]">
                  {isActive ? "Hide details" : "Explore skills"}
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Expanded skills and related projects */}
        {activeCapability && (
          <div
            id="capability-details"
            className="mt-8 scroll-mt-28 border border-[#B18A5A]/30 bg-[#121110] p-6 sm:p-9"
          >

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
                    projectSources[project] ? (
                      <a
                        key={project}
                        href={projectSources[project]}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between border-b border-white/10 pb-3 text-sm text-white/75 transition-colors hover:text-[#D6B58A]"
                      >
                        {project}
                        <ArrowUpRight size={15} className="text-[#B18A5A]" />
                      </a>
                    ) : (
                      <div
                        key={project}
                        className="border-b border-white/10 pb-3 text-sm text-white/55"
                      >
                        {project}{" "}
                        <span className="text-xs text-white/35">
                          (source link unavailable)
                        </span>
                      </div>
                    )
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
