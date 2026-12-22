"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function ResumePage() {
  const {
    profile,
    education,
    experience,
    caseStudies,
    experiments,
    leadership,
    skillGroups,
    foundations,
    achievements,
  } = portfolio;

  const drugDiscovery = experiments.find((e) => e.id === "drug-discovery");

  return (
    <div className="min-h-screen bg-[#0A0A0A] px-4 py-8 text-[#111111] sm:px-6 sm:py-10">
      {/* Top Action Bar (hidden when printing) */}
      <div className="no-print mx-auto mb-6 flex max-w-[820px] flex-wrap items-center justify-between gap-3 rounded-xl border border-[#242424] bg-[#141414] px-4 py-3 text-foreground">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={profile.resumeUrl}
            download="Vemula_Sanath_Chandra_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-medium text-[#05140E] transition-colors hover:bg-[#34D399]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-[#404040]"
          >
            <Printer className="h-3.5 w-3.5 text-accent" />
            <span>Print Page</span>
          </button>
        </div>
      </div>

      {/* Print-ready ATS Resume Sheet */}
      <article className="resume-sheet mx-auto max-w-[820px] rounded-xl border border-[#242424] bg-white p-8 shadow-2xl sm:p-12">
        <header className="border-b border-neutral-300 pb-4 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
            {profile.name}
          </h1>
          <div className="mt-1.5 flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-xs text-neutral-700">
            <a href={`mailto:${profile.email}`} className="underline decoration-neutral-400">
              {profile.email}
            </a>
            <span>|</span>
            <span>Hyderabad</span>
            {profile.phone ? (
              <>
                <span>|</span>
                <span>{profile.phone}</span>
              </>
            ) : null}
          </div>
          <div className="mt-1 flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-xs text-indigo-800">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline decoration-indigo-300">
              {profile.linkedinLabel}
            </a>
            <span className="text-neutral-500">|</span>
            <a href={profile.github} target="_blank" rel="noreferrer" className="underline decoration-indigo-300">
              {profile.githubHandle}
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-5">
          <h2 className="border-b border-neutral-300 pb-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
            Summary
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-neutral-800">
            {profile.summary}
          </p>
        </section>

        {/* Education */}
        <section className="mt-5">
          <h2 className="border-b border-neutral-300 pb-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
            Education
          </h2>
          <div className="mt-2 space-y-2">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]"
              >
                <div>
                  <span className="font-semibold text-neutral-900">{edu.institution}</span>
                  <div className="text-xs italic text-neutral-700">
                    {edu.degree}, {edu.detail}
                  </div>
                </div>
                <span className="text-xs text-neutral-700">{edu.period}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-5">
          <h2 className="border-b border-neutral-300 pb-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
            Experience
          </h2>
          <div className="mt-2 space-y-3">
            {experience.map((exp) => (
              <div key={exp.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[13.5px] font-semibold text-neutral-900">
                    {exp.role}, {exp.company}
                  </h3>
                  <span className="text-xs text-neutral-700">{exp.period}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs italic text-neutral-600">
                    {exp.organizationFull}
                  </p>
                  {exp.sourceUrl ? (
                    <a
                      href={exp.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-indigo-800 underline decoration-indigo-300"
                    >
                      Source Code
                    </a>
                  ) : null}
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed text-neutral-800">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-5">
          <h2 className="border-b border-neutral-300 pb-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
            Projects
          </h2>
          <div className="mt-2 space-y-3">
            {caseStudies
              .filter((c) => c.id !== "tri-agent-flow")
              .map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[13.5px] font-semibold text-neutral-900">
                      {project.title}: {project.tagline}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-indigo-800">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="underline decoration-indigo-300"
                        >
                          Source Code
                        </a>
                      ) : null}
                      {project.githubUrl && project.liveUrl ? (
                        <span className="text-neutral-400">|</span>
                      ) : null}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="underline decoration-indigo-300"
                        >
                          Live Demo
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <p className="text-[11.5px] italic text-neutral-600">
                    {project.stack.join(", ")}
                  </p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed text-neutral-800">
                    {project.architecture.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}

            {drugDiscovery ? (
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[13.5px] font-semibold text-neutral-900">
                    {drugDiscovery.title}
                  </h3>
                </div>
                <p className="text-[11.5px] italic text-neutral-600">
                  {drugDiscovery.stack.join(", ")}
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed text-neutral-800">
                  <li>{drugDiscovery.description}</li>
                  {drugDiscovery.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        {/* Leadership */}
        <section className="mt-5">
          <h2 className="border-b border-neutral-300 pb-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
            Leadership
          </h2>
          <div className="mt-2 space-y-2">
            {leadership.map((item) => (
              <div key={item.organization}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[13.5px] font-semibold text-neutral-900">
                    {item.role}
                  </h3>
                  <span className="text-xs text-neutral-700">{item.period}</span>
                </div>
                <p className="text-xs italic text-neutral-600">{item.organization}</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed text-neutral-800">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-5">
          <h2 className="border-b border-neutral-300 pb-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-[12.5px] leading-relaxed text-neutral-800">
            {skillGroups.map((group) => (
              <p key={group.id}>
                <span className="font-semibold text-neutral-900">{group.title}: </span>
                {group.skills.join(", ")}
              </p>
            ))}
            {foundations.map((f) => (
              <p key={f.title}>
                <span className="font-semibold text-neutral-900">{f.title}: </span>
                {f.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Achievements & Certifications */}
        <section className="mt-5">
          <h2 className="border-b border-neutral-300 pb-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
            Achievements &amp; Certifications
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed text-neutral-800">
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Languages */}
        <section className="mt-5">
          <h2 className="border-b border-neutral-300 pb-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
            Languages
          </h2>
          <p className="mt-2 text-[12.5px] text-neutral-800">
            {profile.spokenLanguages.join(", ")}
          </p>
        </section>
      </article>
    </div>
  );
}
