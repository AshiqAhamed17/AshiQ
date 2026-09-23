"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { TechBadge } from "@/lib/tech-icons";
import { motion, AnimatePresence } from "motion/react";
import { TaptickitIllustration } from "@/components/illustrations/taptickit-illustration";
import { Star, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CornerBrackets } from "@/components/ui/corner-brackets";
import GithubIcon from "@/components/icons/github";

const projectIllustrations: Record<string, React.ComponentType<{ isCardHovered?: boolean }>> = {
  taptickit: TaptickitIllustration,
};

const corners = [
  { position: "top-[-3px] left-[-3px]", border: "border-t border-l" },
  { position: "top-[-3px] right-[-3px]", border: "border-t border-r" },
  { position: "bottom-[-3px] left-[-3px]", border: "border-b border-l" },
  { position: "bottom-[-3px] right-[-3px]", border: "border-b border-r" },
];

const flickerKeyframes = {
  opacity: [0, 1, 0.3, 1, 0.6, 1],
};

const previewSizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

interface StatHighlight {
  value: string;
  label: string;
}

interface ProjectsProps {
  category?: string;
  title?: string;
  description?: string;
  techstacks: string[];
  link?: string;
  github?: string;
  preview?: string;
  previewDark?: string;
  illustration?: string;
  statHighlight?: StatHighlight;
  stars?: number | null;
  index?: number;
}

const StatPanel = ({ value, label, isHovered }: StatHighlight & { isHovered: boolean }) => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-zinc-100 dark:bg-zinc-950">
    <div
      className="absolute inset-0 text-black/[0.07] dark:text-white/[0.08]"
      style={{
        backgroundImage:
          "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    />
    <div
      className={`relative text-center transition-transform duration-500 ${isHovered ? "scale-[1.04]" : "scale-100"}`}
    >
      <p className="font-doto text-3xl font-medium text-foreground md:text-4xl">{value}</p>
      <p className="mt-1.5 font-space-mono text-[10px] uppercase tracking-widest text-muted-foreground md:text-[11px]">
        {label}
      </p>
    </div>
  </div>
);

const ActionButton = ({
  href,
  icon,
  label,
  primary = false,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  primary?: boolean;
}) => (
  <Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => e.stopPropagation()}
    className="flex-1"
  >
    <CornerBrackets className="block">
      <Button size="sm" variant={primary ? "neutral" : "outline"} className="w-full">
        {icon}
        <span className="ml-1.5">{label}</span>
      </Button>
    </CornerBrackets>
  </Link>
);

const Projects = ({
  category,
  title,
  description,
  techstacks,
  link,
  github,
  preview,
  previewDark,
  illustration,
  statHighlight,
  stars,
  index = 0,
}: ProjectsProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const Illustration = illustration ? projectIllustrations[illustration] : null;
  const githubHref = github ? `https://github.com/${github}` : null;

  return (
    <motion.div
      className="group relative flex min-w-0 flex-col border border-black/6 bg-black/2 transition-colors hover:bg-black/4 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <AnimatePresence>
        {isHovered && (
          <>
            <motion.span
              className="pointer-events-none absolute inset-[-3px] z-10 border border-dashed border-black/50 dark:border-white/50"
              initial={{ opacity: 0 }}
              animate={flickerKeyframes}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
            {corners.map(({ position, border }) => (
              <motion.span
                key={position}
                className={`pointer-events-none absolute z-10 ${position} h-[6px] w-[6px] ${border} border-black dark:border-white`}
                initial={{ opacity: 0 }}
                animate={flickerKeyframes}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {(preview || Illustration || statHighlight) && (
        <div className="relative aspect-8/5 w-full overflow-hidden border-b border-black/6 dark:border-white/6">
          {statHighlight ? (
            <StatPanel {...statHighlight} isHovered={isHovered} />
          ) : Illustration ? (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-100 dark:bg-zinc-950">
              <Illustration isCardHovered={isHovered} />
            </div>
          ) : previewDark ? (
            <>
              <Image
                src={preview}
                alt={`${title} preview`}
                fill
                sizes={previewSizes}
                loading="eager"
                className={`bg-white object-cover saturate-[1.12] transition-transform duration-500 dark:hidden ${isHovered ? "scale-[1.04]" : "scale-100"}`}
              />
              <Image
                src={previewDark}
                alt={`${title} preview`}
                fill
                sizes={previewSizes}
                loading="eager"
                className={`hidden bg-black object-cover saturate-[1.12] transition-transform duration-500 dark:block ${isHovered ? "scale-[1.04]" : "scale-100"}`}
              />
            </>
          ) : (
            <Image
              src={preview}
              alt={`${title} preview`}
              fill
              sizes={previewSizes}
              loading="eager"
              className={`bg-white object-cover saturate-[1.12] transition-transform duration-500 dark:bg-black ${isHovered ? "scale-[1.04]" : "scale-100"}`}
            />
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-background/80 to-transparent" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="text-[10px] font-medium text-muted-foreground md:text-[11px]">{category}</p>
          <div className="flex shrink-0 items-center gap-2">
            {stars !== null && stars !== undefined && (
              <span className={`flex items-center gap-0.5 text-[10px] font-medium text-muted-foreground transition-colors duration-300 md:text-xs ${isHovered ? "text-yellow-500" : ""}`}>
                <Star size={"12px"} className={isHovered ? "fill-yellow-500" : "fill-muted-foreground"} />
                {stars}
              </span>
            )}
          </div>
        </div>

        <h1 className="mb-2 font-doto text-base font-medium md:text-lg">{title}</h1>
        <p className="mb-4 line-clamp-3 font-space-mono text-[11px] leading-relaxed text-muted-foreground md:text-xs">
          {description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pb-4">
          {techstacks.map((tech, index) => (
            <TechBadge key={index} name={tech} />
          ))}
        </div>

        {(githubHref || link) && (
          <div className="flex gap-2 border-t border-black/6 pt-4 dark:border-white/6">
            {githubHref && (
              <ActionButton
                href={githubHref}
                icon={<GithubIcon className="h-3.5 w-3.5" />}
                label="Code"
                primary={!link}
              />
            )}
            {link && (
              <ActionButton
                href={link}
                icon={<ArrowUpRight className="h-3.5 w-3.5" />}
                label="Live"
                primary
              />
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Projects;
