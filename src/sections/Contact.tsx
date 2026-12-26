
import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Mail } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../config/profile";

export default function Contact() {
  const [resumeAvailable, setResumeAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(profile.resumePath, { method: "HEAD" })
      .then((response) => {
        const contentType = response.headers.get("content-type") ?? "";
        if (active) setResumeAvailable(response.ok && contentType.includes("application/pdf"));
      })
      .catch(() => {
        if (active) setResumeAvailable(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="contact"
      className="bg-[#080808] px-5 pb-8 pt-20 text-[#F2EFE9] sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Contact heading */}
        <div className="border-t border-white/10 pt-12 sm:pt-16">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#B18A5A]">
            06 / Get in Touch
          </p>

          <h2 className="max-w-4xl text-5xl font-light leading-tight sm:text-6xl lg:text-8xl">
            Have something
            <br />
            <span className="text-[#B18A5A]">in mind?</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-white/45">
            I'm always open to meaningful conversations, new opportunities
            and interesting projects. Let's connect and build something
            worthwhile.
          </p>

          {/* Email CTA */}
          <a
            href={`mailto:${profile.email}`}
            className="group mt-9 inline-flex items-center gap-4 border border-[#B18A5A]/50 px-6 py-4 text-sm transition-all duration-300 hover:border-[#D1AD7B] hover:bg-[#B18A5A]/10"
          >
            <Mail size={18} className="text-[#B18A5A]" />
            <span>{profile.email}</span>
            <ArrowUpRight
              size={17}
              className="text-[#B18A5A] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Social links and resume */}
        <div className="mt-16 flex flex-col justify-between gap-8 border-y border-white/10 py-7 sm:flex-row sm:items-center">

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-white/35">
              Find me online
            </p>

            <div className="flex flex-wrap gap-5">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-[#D1AD7B]"
              >
                <FaGithub size={17} />
                GitHub
                <ArrowUpRight size={13} />
              </a>

              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-[#D1AD7B]"
                >
                  <FaLinkedin size={17} />
                  LinkedIn
                  <ArrowUpRight size={13} />
                </a>
              )}

            </div>
          </div>

          {resumeAvailable && (
            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center justify-center gap-3 border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.15em] text-white/70 transition-all hover:border-[#B18A5A] hover:text-[#D1AD7B]"
            >
              <Download size={16} />
              Download CV
            </a>
          )}
        </div>

        {/* Footer */}
        <footer className="flex flex-col justify-between gap-3 py-7 text-[11px] text-white/30 sm:flex-row">
          <p>© {new Date().getFullYear()} Rahul K N. All rights reserved.</p>

          <p className="tracking-wide">
            Designed & built with curiosity.
          </p>
        </footer>

      </div>
    </section>
  );
}
