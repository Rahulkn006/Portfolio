
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layers3,
  X,
} from "lucide-react";

type Category =
  | "All"
  | "Full Stack"
  | "AI & ML"
  | "Data & BI"
  | "Data Engineering";

type Project = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  categories: Category[];
  repositoryUrl?: string;
  note?: string;
  icon: typeof Code2;
};

const filters: Category[] = [
  "All",
  "Full Stack",
  "AI & ML",
  "Data & BI",
  "Data Engineering",
];

const projects: Project[] = [
  {
    number: "01",
    title: "AI Productivity Hub",
    subtitle: "One workspace for everyday AI workflows",
    description:
      "A Next.js workspace with dashboard areas for notes, YouTube summaries, AI job search and resume building.",
    overview:
      "The repository contains a Supabase-backed dashboard with separate routes for organizing notes, generating structured YouTube summaries, reviewing job-search history and using a resume builder.",
    highlights: [
      "Notes saver with folders and summaries",
      "YouTube transcript extraction and structured summaries",
      "AI job-search workflow and saved search history",
      "Resume-building workflow inside the dashboard",
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "AI SDK"],
    categories: ["Full Stack", "AI & ML"],
    repositoryUrl: "https://github.com/Rahulkn006/AI-Productivity-Hub",
    icon: Layers3,
  },
  {
    number: "02",
    title: "DocuMind AI",
    subtitle: "Document-grounded question answering concept",
    description:
      "A RAG chatbot concept designed to answer questions using document-based context.",
    overview:
      "A portfolio concept for document-grounded question answering. The public source repository is not currently linked, so implementation details and a live demo cannot be independently verified here.",
    highlights: [
      "Document-oriented question answering",
      "Document-oriented question-answering concept",
      "Retrieval-augmented generation workflow",
    ],
    technologies: ["RAG", "LLMs", "Prompt Engineering"],
    categories: ["AI & ML"],
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "SkinProNet",
    subtitle: "Skin lesion classification & segmentation",
    description:
      "A computer vision research project exploring skin-lesion image classification and segmentation.",
    overview:
      "A machine-learning prototype combining EfficientNetV2Small feature extraction, an ACRNN classification approach and U²-Net++ segmentation.",
    highlights: [
      "EfficientNetV2Small feature extraction",
      "ACRNN-based classification approach",
      "U²-Net++ image segmentation",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "EfficientNetV2Small",
      "OpenCV",
    ],
    categories: ["AI & ML"],
    note: "Research prototype, not a clinically validated diagnostic tool.",
    icon: BrainCircuit,
  },
  {
    number: "04",
    title: "Disney+ Hotstar Dashboard",
    subtitle: "Streaming catalogue analysis",
    description:
      "A Power BI dashboard for exploring streaming-catalogue information through interactive visuals.",
    overview:
      "A Power BI report artifact for exploring a streaming catalogue. The repository currently exposes the report file and a screenshot, but no project documentation, so the exact measures and data model are not described as validated features.",
    highlights: [
      "Content type and genre exploration",
      "Power BI report file included in the repository",
      "A dashboard screenshot is available for a quick preview",
    ],
    technologies: ["Power BI", "Data Visualization"],
    categories: ["Data & BI"],
    repositoryUrl:
      "https://github.com/Rahulkn006/power-bi-dashboard/tree/main/hotstar%20project%20dash",
    icon: BarChart3,
  },
  {
    number: "05",
    title: "GlobeTrack",
    subtitle: "Logistics intelligence prototype",
    description:
      "A simulated logistics analytics project exploring vehicle data and delay prediction.",
    overview:
      "A prototype using generated vehicle records, Pandas-based CSV storage, Spark file processing, a Random Forest experiment and a simple Streamlit dashboard.",
    highlights: [
      "Simulated vehicle data generation",
      "Pandas and Spark data processing",
      "Random Forest delay-prediction experiment",
      "Streamlit data view",
    ],
    technologies: [
      "Python",
      "Pandas",
      "Apache Spark",
      "Scikit-learn",
      "Streamlit",
    ],
    categories: ["Data Engineering", "Data & BI", "AI & ML"],
    repositoryUrl: "https://github.com/Rahulkn006/Real-Time-Logistics-Intelligence",
    note: "A simulated prototype, not a live cloud or real-time streaming deployment.",
    icon: Database,
  },
  {
    number: "06",
    title: "GitNews",
    subtitle: "Developer news & GitHub intelligence",
    description:
      "A multi-app developer discovery project with repository trends and news interfaces. Some news content is marked as mock data in the current source, so that feed remains a work in progress.",
    overview:
      "A multi-app developer discovery project with repository trend interfaces and news views. The source currently marks some news content as mock data, so that part should be treated as a work in progress.",
    highlights: [
      "Trending GitHub repository discovery",
      "Repository trend and discovery interfaces",
      "News views are present; some entries are mock content in the current source",
    ],
    technologies: [
      "Astro",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    categories: ["Full Stack"],
    repositoryUrl: "https://github.com/Rahulkn006/gitnews",
    icon: Code2,
  },
  {
    number: "07",
    title: "AI Resume Builder",
    subtitle: "AI-assisted resume creation",
    description:
      "A guided resume builder with AI-powered content improvements and ATS-style feedback.",
    overview:
      "A Next.js resume-builder workflow with sections for personal details, summary, education, skills, projects, experience and a target role. Its repository documents AI-assisted writing, template previews, PDF export and ATS-style feedback; that score is guidance, not a validated hiring-system result.",
    highlights: [
      "Guided resume creation workflow",
      "AI-assisted summary and experience improvements",
      "ATS-style score and keyword suggestions",
      "Multiple resume templates and PDF printing",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Groq",
      "Supabase",
    ],
    categories: ["Full Stack", "AI & ML"],
    repositoryUrl: "https://github.com/Rahulkn006/Ai-resume-builder",
    note: "The resume score is AI-generated feedback, not a validated ATS test.",
    icon: Layers3,
  },
];

export default function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(
    null
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const visibleProjects = projects.filter(
    (project) =>
      activeFilter === "All" ||
      project.categories.includes(activeFilter)
  );

  useEffect(() => {
    if (!selectedProject) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    closeButtonRef.current?.focus();

    const handleDialogKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      } else if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>("[role='dialog']");
        const focusable = dialog?.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleDialogKeys);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleDialogKeys);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="bg-[#080808] px-5 py-16 text-[#F2EFE9] sm:px-8 md:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#B18A5A]">
              05 / Selected Work
            </p>

            <h2 className="text-4xl font-light sm:text-5xl lg:text-6xl">
              Things I've{" "}
              <span className="text-[#B18A5A]">built.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-white/55">
            Selected work across web apps, AI experiments and data projects. Open a project for its scope, stack and available source code.
          </p>
        </div>

        {/* Category filters */}
        <div className="mb-7 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`border px-4 py-2 text-xs transition-colors duration-300 ${
                activeFilter === filter
                  ? "border-[#B18A5A] bg-[#B18A5A]/10 text-[#D6B58A]"
                  : "border-white/10 text-white/45 hover:border-[#B18A5A]/50 hover:text-white/80"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project list */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {visibleProjects.map((project) => {
            const Icon = project.icon;

            return (
              <button
                key={project.number}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-start gap-4 py-7 text-left transition-colors duration-300 hover:bg-white/[0.025] sm:grid-cols-[3rem_minmax(0,1fr)_minmax(12rem,0.55fr)_auto] sm:items-center sm:gap-6 sm:py-8"
              >
                <div className="flex items-center justify-center pt-1 sm:pt-0">
                  <span className="text-[10px] tracking-[0.16em] text-[#B18A5A]">
                    {project.number} / 07
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B18A5A]/25 text-[#B18A5A] sm:flex">
                      <Icon size={16} strokeWidth={1.4} />
                    </span>
                    <h3 className="text-lg font-medium leading-snug sm:text-xl">
                    {project.title}
                    </h3>
                  </div>

                  <p className="mt-1 text-xs text-[#B18A5A]/80">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 max-w-3xl text-sm leading-6 text-white/55">
                    {project.description}
                  </p>
                </div>

                <div className="col-span-2 flex flex-wrap gap-2 sm:col-span-1 sm:flex-col sm:items-start">
                  {project.technologies.slice(0, 4).map((technology) => (
                    <span key={technology} className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-white/45">{technology}</span>
                  ))}
                </div>

                <div className="flex items-center justify-end pt-1 sm:pt-0">
                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-[#B18A5A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Project detail popup */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#B18A5A]/30 bg-[#11100F] p-6 shadow-2xl sm:p-9"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/10 text-white/60 transition-colors hover:border-[#B18A5A] hover:text-white"
              >
                <X size={17} />
              </button>

              <p className="mb-3 text-xs tracking-[0.25em] text-[#B18A5A]">
                PROJECT {selectedProject.number} / 07
              </p>

              <h3
                id="project-dialog-title"
                className="max-w-lg pr-8 text-2xl font-light sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-2 text-sm text-[#B18A5A]/80">
                {selectedProject.subtitle}
              </p>

              <p className="mt-6 text-sm leading-7 text-white/60">
                {selectedProject.overview}
              </p>

              <div className="mt-8">
                <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-[#B18A5A]">
                  Project Highlights
                </h4>

                <div className="space-y-3">
                  {selectedProject.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-start gap-3 text-sm text-white/65"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B18A5A]" />
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>

              {selectedProject.repositoryUrl ? (
                <a
                  href={selectedProject.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 border border-[#B18A5A]/40 px-4 text-sm text-[#D6B58A] transition-colors hover:border-[#D6B58A] hover:bg-[#B18A5A]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B58A]"
                >
                  View source repository <ArrowUpRight size={16} />
                </a>
              ) : (
                <p className="mt-8 text-xs text-white/40">Source repository link is not available yet.</p>
              )}

              <div className="mt-8">
                <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-[#B18A5A]">
                  Technologies
                </h4>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-white/10 px-3 py-2 text-xs text-white/65"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.note && (
                <p className="mt-7 border-t border-white/10 pt-4 text-xs leading-6 text-white/35">
                  Note: {selectedProject.note}
                </p>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
