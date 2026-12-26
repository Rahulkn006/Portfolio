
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
    subtitle: "AI-powered productivity platform",
    description:
      "A collection of AI-powered tools designed to make everyday digital tasks easier.",
    overview:
      "A productivity platform bringing multiple tools together, including a notes saver, YouTube summarizer, job search and AI resume-building features.",
    highlights: [
      "Notes saving and organization",
      "YouTube video summarization",
      "Job search functionality",
      "AI-assisted resume creation",
    ],
    technologies: ["React", "Next.js", "AI API Integration"],
    categories: ["Full Stack", "AI & ML"],
    icon: Layers3,
  },
  {
    number: "02",
    title: "DocuMind AI",
    subtitle: "Retrieval-Augmented Generation",
    description:
      "A RAG chatbot concept designed to answer questions using document-based context.",
    overview:
      "An AI document assistant built around the idea of retrieval-augmented generation, connecting document context with language-model responses.",
    highlights: [
      "Document-oriented question answering",
      "Retrieval-Augmented Generation concept",
      "Context-aware AI responses",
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
      "A dashboard exploring content type, country, director, rating and genre fields through charts, cards and catalogue views.",
    highlights: [
      "Content type and genre exploration",
      "Country-based visual analysis",
      "Director and rating views",
    ],
    technologies: ["Power BI", "Data Visualization"],
    categories: ["Data & BI"],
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
    note: "A simulated prototype, not a live cloud or real-time streaming deployment.",
    icon: Database,
  },
  {
    number: "06",
    title: "GitNews",
    subtitle: "Developer news & GitHub intelligence",
    description:
      "A developer-focused platform bringing repository trends and technology news together.",
    overview:
      "A broader developer-intelligence platform exploring trending GitHub repositories, technical news and tools for discovering engineering activity.",
    highlights: [
      "Trending GitHub repository discovery",
      "Technology and developer news",
      "Repository-focused exploration",
    ],
    technologies: [
      "Astro",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    categories: ["Full Stack"],
    icon: Code2,
  },
  {
    number: "07",
    title: "AI Resume Builder",
    subtitle: "AI-assisted resume creation",
    description:
      "A guided resume builder with AI-powered content improvements and ATS-style feedback.",
    overview:
      "A web application that helps users create tailored resumes, improve written content, explore templates and receive AI-generated resume feedback.",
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

          <p className="max-w-sm text-sm leading-6 text-white/45">
            A selection of projects across software development,
            artificial intelligence and data.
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

        {/* Project grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const Icon = project.icon;

            return (
              <button
                key={project.number}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group flex min-h-[230px] flex-col border border-white/10 bg-[#10100F] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#B18A5A]/50 hover:bg-[#15130F] sm:p-6"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-[#B18A5A]">
                    {project.number} / 07
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center border border-[#B18A5A]/25 text-[#B18A5A] transition-colors duration-300 group-hover:bg-[#B18A5A]/10">
                    <Icon size={17} strokeWidth={1.4} />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#B18A5A]/80">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/45">
                    {project.description}
                  </p>
                </div>

                <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                    Explore project
                  </span>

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
