import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import type { Project } from "~/utils/project";

const cardClassName =
  "relative block h-full overflow-hidden rounded-lg border border-accent/20 bg-black/40 font-mono";

export default function ProjectCard({
  href,
  title,
  imageSrc,
  description,
  status,
}: Project) {
  const content = (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15 blur-[60px] group-hover:opacity-30 motion-safe:transition-opacity motion-safe:duration-200"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />

      <div className="border-accent/20 bg-accent/10 relative flex flex-wrap items-center gap-x-2.5 gap-y-1 border-b px-4 py-2.5">
        <div className="font-medium text-gray-200">{title}</div>
        {status && (
          <span className="border-text/20 text-text/75 rounded border bg-black/20 px-1.5 py-0.5 text-xs leading-4">
            {status}
          </span>
        )}
        {href && (
          <span
            aria-hidden="true"
            className="text-accent/65 group-hover:text-accent group-focus-visible:text-accent ml-auto flex shrink-0 items-center gap-1 text-xs font-medium"
          >
            <span className="hidden opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity motion-safe:duration-200 sm:inline">
              {href.startsWith("https://github.com/") ? "CODE" : "VIEW"}
            </span>
            <ArrowUpRight className="size-4" />
          </span>
        )}
      </div>

      <p className="relative p-5 text-sm leading-relaxed text-gray-300 sm:text-base">
        {description}
      </p>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
    >
      {href ? (
        <Link
          href={href}
          target="_blank"
          rel="noopener"
          className={`${cardClassName} group hover:border-accent/70 focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-colors motion-safe:duration-200`}
        >
          {content}
        </Link>
      ) : (
        <div className={cardClassName}>{content}</div>
      )}
    </motion.div>
  );
}
