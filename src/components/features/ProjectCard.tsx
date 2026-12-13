"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/constants";
import { useTheme } from "@/contexts/ThemeContext";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
  /** Small image-on-top card for the home page. */
  compact?: boolean;
}

const host = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

function Preview({
  project,
  sizes,
  priority,
  className,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] overflow-hidden bg-[var(--bg-tertiary)]",
        className
      )}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--bg-tertiary)] to-[var(--bg-hover)]">
          <span className="text-4xl font-bold tracking-tight text-[var(--text-muted)]">
            {project.title
              .split(" ")
              .map((word) => word[0])
              .join("")}
          </span>
        </div>
      )}
    </div>
  );
}

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-[var(--bg-tertiary)] border-b border-[var(--border-color)]">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-[var(--window-close)]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[var(--window-minimize)]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[var(--window-maximize)]" />
      </span>
      <span className="flex-1 truncate px-2 py-0.5 rounded bg-[var(--bg-primary)] text-[11px] text-[var(--text-muted)]">
        {host(url)}
      </span>
    </div>
  );
}

export function ProjectCard({ project, index, compact }: ProjectCardProps) {
  const { isGeek } = useTheme();
  const featured = project.featured && !compact;
  const sizes = featured
    ? "(min-width: 768px) 520px, 100vw"
    : "(min-width: 768px) 420px, 100vw";

  const linkProps = {
    href: project.url,
    target: "_blank",
    rel: "noopener noreferrer",
  };

  // Regular mode: screenshot card
  if (!isGeek) {
    return (
      <a
        {...linkProps}
        className={cn(
          "group flex flex-col overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] no-underline hover:no-underline",
          "shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-[var(--accent-primary)]",
          featured && "md:col-span-full md:flex-row"
        )}
      >
        <div
          className={cn(
            "border-b border-[var(--border-color)]",
            featured && "md:flex md:w-3/5 md:flex-col md:border-b-0 md:border-r"
          )}
        >
          <BrowserBar url={project.url} />
          <Preview
            project={project}
            sizes={sizes}
            priority={featured}
            className={featured ? "md:aspect-auto md:flex-1" : undefined}
          />
        </div>

        <div className={cn("flex flex-1 flex-col p-5", featured && "md:p-6")}>
          {featured && (
            <span className="mb-3 self-start rounded-full bg-[var(--accent-primary)] px-2.5 py-0.5 text-xs font-medium text-white">
              Latest project
            </span>
          )}
          <h3
            className={cn(
              "flex items-center gap-1.5 font-semibold text-[var(--text-primary)]",
              featured ? "text-xl md:text-2xl" : "text-lg"
            )}
          >
            {project.title}
            <ArrowUpRight
              size={18}
              className="text-[var(--text-muted)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
            />
          </h3>
          <p className="mt-1 text-sm font-medium text-[var(--accent-primary)]">
            {project.tagline}
          </p>
          {!compact && (
            <>
              <p className="mt-2 text-xs uppercase tracking-wide text-[var(--text-muted)]">
                {project.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </a>
    );
  }

  // Geek mode: code on one side, live preview on the other
  return (
    <div className="group border border-[var(--border-color)] rounded bg-[var(--bg-secondary)] overflow-hidden hover:border-[var(--accent-primary)] transition-colors">
      {/* File tab header */}
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-[var(--bg-tertiary)] border-b border-[var(--border-color)]">
        <span className="text-xs text-[var(--text-secondary)]">
          {project.id}.ts
        </span>
        {project.featured && (
          <span className="text-xs text-[var(--syntax-comment)]">
            {"// latest"}
          </span>
        )}
      </div>

      <div className="grid md:grid-cols-5">
        <div className="p-4 space-y-4 md:col-span-3">
          {/* Code-style content */}
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-[var(--syntax-keyword)]">const</span>
              <span className="text-[var(--syntax-variable)]">
                project_{index + 1}
              </span>
              <span className="text-[var(--text-primary)]">=</span>
              <span className="text-[var(--text-primary)]">{"{"}</span>
            </div>

            <div className="pl-4 space-y-1">
              <p>
                <span className="text-[var(--syntax-variable)]">name</span>
                <span className="text-[var(--text-primary)]">: </span>
                <span className="text-[var(--syntax-string)]">
                  {`"${project.title}"`}
                </span>
                <span className="text-[var(--text-primary)]">,</span>
              </p>
              <p>
                <span className="text-[var(--syntax-variable)]">tagline</span>
                <span className="text-[var(--text-primary)]">: </span>
                <span className="text-[var(--syntax-string)] break-words">
                  {`"${project.tagline}"`}
                </span>
                <span className="text-[var(--text-primary)]">,</span>
              </p>
              <p>
                <span className="text-[var(--syntax-variable)]">role</span>
                <span className="text-[var(--text-primary)]">: </span>
                <span className="text-[var(--syntax-string)] break-words">
                  {`"${project.role}"`}
                </span>
                <span className="text-[var(--text-primary)]">,</span>
              </p>
              <div>
                <span className="text-[var(--syntax-variable)]">desc</span>
                <span className="text-[var(--text-primary)]">: </span>
                <span className="text-[var(--syntax-string)] break-words">
                  {`"${project.description}"`}
                </span>
                <span className="text-[var(--text-primary)]">,</span>
              </div>
              <div>
                <span className="text-[var(--syntax-variable)]">stack</span>
                <span className="text-[var(--text-primary)]">: [</span>
                {project.tags.map((tag, tagIndex) => (
                  <span key={tag}>
                    <span className="text-[var(--syntax-string)]">{`"${tag}"`}</span>
                    <span className="text-[var(--text-primary)]">
                      {tagIndex < project.tags.length - 1 ? ", " : ""}
                    </span>
                  </span>
                ))}
                <span className="text-[var(--text-primary)]">],</span>
              </div>
            </div>

            <p>
              <span className="text-[var(--text-primary)]">{"};"}</span>
            </p>
          </div>

          {/* Link */}
          <a
            {...linkProps}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--syntax-variable)] hover:text-[var(--accent-success)] transition-colors no-underline"
          >
            <span>{host(project.url)}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Preview pane */}
        <a
          {...linkProps}
          aria-label={`Open ${project.title}`}
          className="block border-t border-[var(--border-color)] md:col-span-2 md:border-t-0 md:border-l"
        >
          <div className="px-3 py-1 text-[11px] uppercase tracking-wider text-[var(--text-muted)] border-b border-[var(--border-color)]">
            preview
          </div>
          <Preview project={project} sizes={sizes} priority={project.featured} />
        </a>
      </div>
    </div>
  );
}
