
import { useState } from "react";
import {
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  ChevronDown,
} from "lucide-react";

import "./Journey.css";

type Milestone = {
  id: number;
  period: string;
  category: string;
  title: string;
  place: string;
  description: string;
  details: string[];
  type: "education" | "experience" | "training";
};

const milestones: Milestone[] = [
  {
    id: 1,
    period: "2018 – 2020",
    category: "EDUCATION",
    title: "Higher Secondary",
    place: "SNHSS Vadakara",
    description:
      "Completed higher secondary education in the Bio-Science stream.",
    details: [
      "Bio-Science stream",
      "Higher Secondary education",
    ],
    type: "education",
  },
  {
    id: 2,
    period: "2020 – 2023",
    category: "EDUCATION",
    title: "Diploma in Mechanical Engineering",
    place: "Indira Gandhi Polytechnic College, Mahe",
    description:
      "Built a foundation in engineering principles and technical problem-solving.",
    details: [
      "Mechanical Engineering",
      "Diploma qualification",
    ],
    type: "education",
  },
  {
    id: 3,
    period: "September 2023 – September 2026",
    category: "EDUCATION",
    title: "BCA — Data Science & AI",
    place: "Yenepoya University",
    description:
      "Developed knowledge across programming, data analytics, artificial intelligence and software development.",
    details: [
      "Specialisation in Data Science & Artificial Intelligence",
      "CGPA: 8.0 / 10",
      "Academic and practical projects",
    ],
    type: "education",
  },
  {
    id: 4,
    period: "March – April 2026",
    category: "INTERNSHIP",
    title: "AI & Web Development Intern",
    place: "Networkers Home",
    description:
      "Gained practical exposure to AI-enabled web applications and development workflows.",
    details: [
      "REST API integration",
      "Data processing",
      "Functional testing and debugging",
    ],
    type: "experience",
  },
  {
    id: 5,
    period: "July – October 2026",
    category: "INTERNSHIP",
    title: "Full Stack Intern",
    place: "Ollasoftware",
    description:
      "Worked on AI-powered products and full-stack application development.",
    details: [
      "LLM integrations and API workflows",
      "Frontend and product improvements",
      "Application testing",
    ],
    type: "experience",
  },
  
{
  id: 6,
  period: "2026 – Present",
  category: "PROFESSIONAL DEVELOPMENT",
  title: "Forward Deployed Engineering",
  place: "FDE Training Program",
  description:
    "Developing the ability to identify real-world technical challenges and engineer practical, scalable software and AI solutions through problem discovery, system integration and end-to-end solution delivery.",
  details: [
    "Problem discovery, requirement analysis and translating business challenges into technical solutions",
    "Solution architecture, system design and end-to-end application development",
    "Full-stack engineering using React, TypeScript, Node.js and modern web technologies",
    "Backend engineering, REST API development, database design and third-party integrations",
    "Applied AI engineering, LLM integration, prompt engineering, RAG pipelines and AI agents",
    "Machine Learning, Deep Learning and data-driven application development",
    "Cloud technologies, deployment workflows, debugging and production-oriented testing",
    "Building, integrating and iterating on practical solutions based on real-world requirements",
  ],
  type: "training",
},

];

function getMilestoneIcon(type: Milestone["type"]) {
  if (type === "education") return GraduationCap;
  if (type === "experience") return BriefcaseBusiness;
  return Code2;
}

export default function Journey() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-[#080808] px-5 py-24 text-[#F2EFE9] sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#B18A5A]">
            04 / The Journey
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
              Back in
              <br />
              <span className="text-[#B18A5A]">Time.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-white/50">
              Every step has shaped the way I think, learn and build.
              Here's a look at the journey so far.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="journey-timeline relative">

          {milestones.map((milestone, index) => {
            const Icon = getMilestoneIcon(milestone.type);
            const isExpanded = expandedId === milestone.id;
            const isLeft = index % 2 === 0;

            return (
              <div
                key={milestone.id}
                className="journey-row relative mb-10 grid grid-cols-[28px_1fr] gap-x-5 md:grid-cols-[1fr_72px_1fr] md:gap-x-0"
              >

                {/* Timeline marker */}
                <div className="journey-marker z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
                  <div className="journey-marker-inner flex h-10 w-10 items-center justify-center rounded-full border border-[#B18A5A]/50 bg-[#15120F] text-[#C19A69] shadow-lg">
                    <Icon size={17} strokeWidth={1.4} />
                  </div>
                </div>

                {/* Milestone card */}
                <div
                  className={`journey-card col-start-2 row-start-1 min-w-0 md:col-start-${isLeft ? "1" : "3"} ${
                    isLeft ? "md:row-start-1" : "md:row-start-1"
                  }`}
                >
                  <div className="border border-white/10 bg-[#11100F] p-5 transition-colors duration-300 hover:border-[#B18A5A]/40 sm:p-7">

                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs tracking-[0.2em] text-[#B18A5A]">
                        {milestone.period}
                      </span>

                      <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                        {milestone.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-medium leading-snug sm:text-2xl">
                      {milestone.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#B18A5A]/80">
                      {milestone.place}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-white/50">
                      {milestone.description}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : milestone.id)
                      }
                      aria-expanded={isExpanded}
                      aria-controls={`milestone-details-${milestone.id}`}
                      className="mt-6 flex w-full items-center justify-between border-t border-white/10 pt-4 text-left text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-[#C19A69]"
                    >
                      {isExpanded ? "Show less" : "Explore milestone"}

                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div id={`milestone-details-${milestone.id}`} hidden={!isExpanded} className="milestone-details mt-4 space-y-3">
                        {milestone.details.map((detail) => (
                          <div
                            key={detail}
                            className="flex items-start gap-3 text-sm text-white/65"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B18A5A]" />
                            {detail}
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Closing line */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-sm font-light tracking-wide text-white/40">
            Still learning. Still building. The journey continues.
          </p>
        </div>

      </div>
    </section>
  );
}
