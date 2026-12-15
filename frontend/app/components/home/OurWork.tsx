"use client";

import Link from "next/link";
import Image from "next/image";
import Container from "../shared/Container";
import { ArrowIcon } from "../shared/icons";
import { useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";

const NAVY = "#132a43";
const TEAL = "#0d9488";
const GREEN = "#0be881";

/** One card, built from a published project in Admin -> Portfolio (see OurWorkSection). */
export type Project = {
  name: string;
  href?: string;
  year?: string;
  category?: string;
  image?: string;
  unoptimized?: boolean;
};

const CARD_START_MS = 150;
const CARD_STEP_MS = 90;

function ArrowBadge() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-400 transition-colors duration-300 group-hover:border-teal-500 group-hover:bg-teal-500 group-hover:text-white">
      <span className="block" style={{ transform: "rotate(-45deg)" }}>
        <ArrowIcon />
      </span>
    </span>
  );
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const $t = useCmsText();
  const { name, year, category, image, href, unoptimized } = project;
  return (
    <div className="animate-fade-up group cursor-pointer" style={{ animationDelay: `${delay}ms` }}>
      <Link
        href={href || "/portfolio"}
        aria-label={`View ${name} project`}
        className="relative block w-full overflow-hidden rounded-2xl"
        style={{ aspectRatio: "595 / 580" }}
      >
        {image ? (
          <Image
            src={image}
            alt={`${name} project preview`}
            fill
            unoptimized={unoptimized}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            sizes="(min-width: 1024px) 45vw, (min-width: 640px) 48vw, 92vw"
          />
        ) : (
          <div className="absolute inset-0 bg-slate-100" />
        )}
        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />

        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <span
            className="translate-y-2 rounded-full bg-white px-4 py-2 text-xs font-bold shadow-lg transition-transform duration-500 group-hover:translate-y-0"
            style={{ color: NAVY }}
          >
            {html($t("OurWork__t1", "View Project"))}</span>
        </div>
      </Link>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-small font-bold" style={{ color: NAVY }}>
          {name}
        </p>
        {year && <span className="text-xs text-slate-400">{year}</span>}
      </div>
      <div className="mt-1 flex items-center justify-between">
        <p className="text-caption text-slate-400">{category}</p>
        <ArrowBadge />
      </div>
    </div>
  );
}

function Heading() {
  const $t = useCmsText();
  return (
    <div className="animate-fade-up">
      <p className="text-body flex items-center gap-2 font-extrabold" style={{ color: NAVY }}>
        <span aria-hidden style={{ color: GREEN }}>
          {"//"}
        </span>
        {rich($t("OurWork__t2", "Our Work"))}</p>
      <h2 className="text-h2 mt-3 font-bold" style={{ color: NAVY }}>{rich($t("OurWork__t3m", "Projects That Reflect Our <span class=\"text-[#0d9488]\">Design Excellence</span>"))}</h2>
    </div>
  );
}

function ViewAll() {
  const $t = useCmsText();
  return (
    <div className="animate-fade-up" style={{ animationDelay: `${CARD_START_MS + 6 * CARD_STEP_MS}ms` }}>
      <p className="text-small text-slate-500">
        {rich($t("OurWork__t5", "Shaping digital experiences with precision and purpose."))}</p>
      <Link
        href={$t("OurWork__t6", "/portfolio")}
        className="group mt-4 flex max-w-[280px] items-center justify-between gap-4 rounded-2xl bg-slate-100 py-2 pl-5 pr-2 transition-colors hover:bg-slate-200"
      >
        <span className="text-sm font-bold" style={{ color: NAVY }}>
          {html($t("OurWork__t7", "View All Projects"))}</span>
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 bg-white transition-colors duration-300 group-hover:bg-[#0be881] group-hover:text-white"
          style={{ borderColor: GREEN, color: GREEN }}
        >
          <span className="block" style={{ transform: "rotate(-45deg)" }}>
            <ArrowIcon />
          </span>
        </span>
      </Link>
    </div>
  );
}

/** The projects come from Admin -> Portfolio; only the texts around them are edited in the page. */
export default function OurWork({ projects = [] }: { projects?: Project[] }) {
  const leftProjects = projects.slice(0, 3);
  const rightProjects = projects.slice(3, 6);
  return (
    <section className="bg-white py-8 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto lg:w-[90%] 2xl:w-[84%]">
          <div className="mb-8 lg:hidden">
            <Heading />
          </div>

          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:gap-x-8">
            <div className="flex flex-col gap-8">
              {leftProjects.map((project, i) => (
                <ProjectCard key={project.name} project={project} delay={CARD_START_MS + i * CARD_STEP_MS} />
              ))}

              <div className="hidden lg:block">
                <ViewAll />
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="hidden lg:block">
                <Heading />
              </div>
              {rightProjects.map((project, i) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  delay={CARD_START_MS + (leftProjects.length + i) * CARD_STEP_MS}
                />
              ))}
            </div>
          </div>

          <div className="mt-10 lg:hidden">
            <ViewAll />
          </div>
        </div>
      </Container>
    </section>
  );
}
