import Image from "next/image";
import Link from "next/link";
import {
  ArrowSquareOutIcon,
  DownloadSimpleIcon,
  GithubLogoIcon,
  ImageIcon,
  UserCircleIcon,
} from "@phosphor-icons/react/ssr";

import Card from "@/components/ui/card";
import Chip from "@/components/ui/chip";
import { getButtonStyles } from "@/components/ui/button";
import { projects, projectCategories, type Project } from "@/data/projects";
import ProjectCover from "@/components/ui/project-cover";
import ProjectPageCard from "@/components/ui/project-page-card";

function ProjectImage({ project }: { project: Project }) {
  return (
    <div className="project-image">
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.title}
          fill
          sizes="(max-width: 767px) 85vw, (max-width: 1199px) 50vw, 600px"
          className="object-contain"
        />
      ) : (
        <div className="project-image-placeholder">
          <ImageIcon size={36} weight="duotone" aria-hidden="true" />
          <span className="text-sm">Image coming soon</span>
        </div>
      )}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const exploreLinks = [
    {
      label: project.links?.demoLabel ?? "Live demo",
      href: project.links?.demo,
      Icon: ArrowSquareOutIcon,
    },
    ...(project.links?.downloads ?? []).map((download) => ({
      label: download.label,
      href: download.href,
      Icon: DownloadSimpleIcon,
    })),
    {
      label: "Download APK",
      href: project.links?.download,
      Icon: DownloadSimpleIcon,
    },
  ].filter((link): link is typeof link & { href: string } =>
    Boolean(link.href),
  );

  const sourceLinks = project.links?.source ?? [];

  if (exploreLinks.length === 0 && sourceLinks.length === 0) {
    return null;
  }

  return (
    <footer className="project-links space-y-6">
      {exploreLinks.length > 0 && (
        <div>
          <h4 className="text-eyebrow">Explore the project</h4>

          <div className="mt-3 flex flex-wrap gap-2">
            {exploreLinks.map(({ label, href, Icon }) => {
              const external = /^https?:\/\//i.test(href);

              return (
                <a
                  key={`${label}-${href}`}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={`${getButtonStyles("secondary")} inline-flex items-center gap-2`}
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                  {external && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}

      {sourceLinks.length > 0 && (
        <div>
          <h4 className="text-eyebrow">Source code</h4>

          <div className="mt-3 flex flex-wrap gap-2">
            {sourceLinks.map(({ label, href }) => {
              const external = /^https?:\/\//i.test(href);

              return (
                <a
                  key={`${label}-${href}`}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={`${getButtonStyles("secondary")} inline-flex items-center gap-2`}
                >
                  <GithubLogoIcon size={18} aria-hidden="true" />
                  {label}
                  {external && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </footer>
  );
}

function ProjectDetailCards({
  items,
}: {
  items: NonNullable<Project["features"]>;
}) {
  return (
    <div className="project-detail-cards">
      {items.slice(0, 6).map((item) => {
        const detail =
          typeof item === "string" ? { title: item, description: "" } : item;

        return (
          <Card key={detail.title} title={detail.title} headingAs="h5">
            {detail.description && (
              <p className="text-description mt-3">{detail.description}</p>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function SoftwareCard({ project }: { project: Project }) {
  return (
    <ProjectPageCard
      id={project.id}
      title={project.title}
      className="project-detail-card software-project-card scroll-mt-8"
      image={
        <ProjectCover
          title={project.title}
          video={project.video}
          poster={project.poster}
        />
      }
    >
      <div className="project-case-study">
        <section>
          <h4 className="text-eyebrow">Project overview</h4>
          <p className="text-description mt-3">{project.description}</p>
        </section>

        {project.problem && (
          <section>
            <h4 className="text-eyebrow">The problem</h4>
            <p className="text-description mt-3">{project.problem}</p>
          </section>
        )}

        {!!project.features?.length && (
          <section>
            <h4 className="text-eyebrow">Key features</h4>
            <ProjectDetailCards items={project.features} />
          </section>
        )}

        {!!project.contributions?.length && (
          <section>
            <h4 className="text-eyebrow">My contributions</h4>
            <p className="text-description mt-3">
              {Array.isArray(project.contributions)
                ? project.contributions.join(". ")
                : project.contributions}
            </p>
          </section>
        )}

        {!!project.learnings?.length && (
          <section>
            <h4 className="text-eyebrow">My learnings</h4>
            <ProjectDetailCards items={project.learnings} />
          </section>
        )}

        {!!project.technologies?.length && (
          <section>
            <h4 className="text-eyebrow">Technologies</h4>

            <ul
              aria-label={`${project.title} technologies`}
              className="mt-4 flex flex-wrap gap-2"
            >
              {project.technologies.map((technology) => (
                <li key={technology}>
                  <Chip>{technology}</Chip>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <ProjectLinks project={project} />
    </ProjectPageCard>
  );
}

function PublicationCard({ project }: { project: Project }) {
  const formattedDate = project.date
    ? new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(`${project.date}T00:00:00Z`))
    : undefined;

  return (
    <figure id={project.id} className="publication-project-card scroll-mt-8">
      <div className="publication-poster">
        {project.poster ? (
          <Image
            src={project.poster}
            alt={`Church social media poster${
              formattedDate ? ` created ${formattedDate}` : ""
            }`}
            fill
            unoptimized
            sizes="(max-width: 767px) 50vw, 600px"
            className="publication-poster-image"
          />
        ) : (
          <div className="publication-poster-placeholder">
            <ImageIcon
              size={32}
              weight="duotone"
              aria-hidden="true"
              className="text-primary"
            />
            <span className="text-caption">Poster coming soon</span>
          </div>
        )}
      </div>

      {project.date && (
        <figcaption className="publication-date">
          <time dateTime={project.date} className="text-caption">
            <span className="sr-only">Created </span>
            {formattedDate}
          </time>
        </figcaption>
      )}
    </figure>
  );
}

function ProductionCard({ project }: { project: Project }) {
  const formattedDate = project.date
    ? new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(`${project.date}T00:00:00Z`))
    : undefined;

  return (
    <figure id={project.id} className="publication-project-card scroll-mt-8">
      <div className="publication-poster">
        {project.poster ? (
          <Image
            src={project.poster}
            alt={`Production design${
              formattedDate ? ` created ${formattedDate}` : ""
            }`}
            fill
            unoptimized
            sizes="(max-width: 767px) 50vw, 600px"
            className="publication-poster-image"
          />
        ) : (
          <div className="publication-poster-placeholder">
            <ImageIcon
              size={32}
              weight="duotone"
              aria-hidden="true"
              className="text-primary"
            />
            <span className="text-caption">Design coming soon</span>
          </div>
        )}
      </div>

      {project.date && (
        <figcaption className="publication-date">
          <time dateTime={project.date} className="text-caption">
            <span className="sr-only">Created </span>
            {formattedDate}
          </time>
        </figcaption>
      )}
    </figure>
  );
}

function PreviewCard({ project }: { project: Project }) {
  return (
    <article className="project-preview-card surface-elevated">
      <ProjectCover
        title={project.title}
        video={project.video}
        poster={project.poster}
      />

      <div className="project-preview-body">
        <p className="text-eyebrow">{project.category}</p>

        <h3 className="mt-3">
          <Link
            href={`/projects#${project.id}`}
            className="transition-standard hover:text-primary"
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-description mt-3 line-clamp-3">
          {project.description}
        </p>

        <Link
          href={`/projects#${project.id}`}
          className={`${getButtonStyles("secondary")} mt-5 inline-flex items-center gap-2`}
        >
          View project
          <ArrowSquareOutIcon size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function ProjectsScene({ full = false }: { full?: boolean }) {
  if (!full) {
    // Interleave categories so the first cards show the range of work.
    const groups = projectCategories.map((category) =>
      projects.filter((project) => project.category === category.id),
    );

    const previewProjects = Array.from(
      { length: Math.max(0, ...groups.map((group) => group.length)) },
      (_, index) => groups.flatMap((group) => group.slice(index, index + 1)),
    ).flat();

    return (
      <div className="projects-preview">
        <ul
          aria-label="Projects across all categories"
          className="projects-preview-track"
        >
          {previewProjects.map((project) => (
            <li key={project.id} className="project-preview-item">
              <PreviewCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="projects-sections">
      {projectCategories.map((category) => {
        const items = projects.filter(
          (project) => project.category === category.id,
        );

        if (items.length === 0) return null;

        return (
          <section key={category.id} aria-labelledby={`${category.id}-heading`}>
            <header className="project-category-header">
              <h2 id={`${category.id}-heading`} className="text-eyebrow">
                {category.id}
              </h2>

              <p className="text-description mt-4 max-w-3xl">
                {category.description}
              </p>
            </header>

            <div
              className={
                category.id === "software"
                  ? "projects-software-grid"
                  : "projects-publication-grid"
              }
            >
              {items.map((project) =>
                project.category === "software" ? (
                  <SoftwareCard key={project.id} project={project} />
                ) : project.category === "publication" ? (
                  <PublicationCard key={project.id} project={project} />
                ) : (
                  <ProductionCard key={project.id} project={project} />
                ),
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
