import {
  ArrowSquareOutIcon,
  DownloadSimpleIcon,
  GithubLogoIcon,
  ImageIcon,
} from "@phosphor-icons/react/ssr";

import Card from "@/components/ui/card";
import Chip from "@/components/ui/chip";
import { getButtonStyles } from "@/components/ui/button";
import { projects, projectCategories, type Project } from "@/data/projects";
import ProjectCover from "@/components/ui/project-cover";
import ProjectPageCard from "@/components/ui/project-page-card";
import ProjectsPreview from "@/components/ui/projects-preview";
import ProjectImagePreview from "@/components/ui/project-image-preview";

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

function getCategoryPreviewImages(category: Project["category"]) {
  return projects.flatMap((project) => {
    if (project.category !== category || !project.poster) {
      return [];
    }

    return [
      {
        src: project.poster,
        alt: `${project.title}${
          project.date ? ` — created ${project.date}` : ""
        }`,
      },
    ];
  });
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
          <ProjectImagePreview
  src={project.poster}
  alt={`Church social media poster${
    formattedDate ? ` created ${formattedDate}` : ""
  }`}
  images={getCategoryPreviewImages(project.category)}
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
          <ProjectImagePreview
  src={project.poster}
  alt={`Production design${
    formattedDate ? ` created ${formattedDate}` : ""
  }`}
  images={getCategoryPreviewImages(project.category)}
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

export default function ProjectsScene({ full = false }: { full?: boolean }) {
  if (!full) {
    return <ProjectsPreview items={projects} />;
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
