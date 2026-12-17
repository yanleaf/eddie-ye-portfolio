import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolioContent, getProject } from "@/lib/content";

export async function generateStaticParams() {
  const { projects } = await getPortfolioContent();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  return { title: project ? `${project.title}｜Eddie Ye 葉宗諺` : "Eddie Ye 葉宗諺" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { projects } = await getPortfolioContent();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="project">
      <Link href="/#work" className="back-link">
        ← Selected work
      </Link>
      <p className="eyebrow">
        Case {project.index} · {project.label}
      </p>
      <h1>{project.title}</h1>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="lead project-summary">{project.summary}</p>

      <dl className="hero-meta project-meta">
        <div>
          <dt>Tags</dt>
          <dd>{project.tags.join("、")}</dd>
        </div>
        <div>
          <dt>Tools 工具</dt>
          <dd>{project.tools}</dd>
        </div>
        {project.externalUrl ? (
          <div>
            <dt>Live site</dt>
            <dd>
              <a href={project.externalUrl} target="_blank" rel="noreferrer">
                開啟網站 ↗
              </a>
            </dd>
          </div>
        ) : null}
      </dl>

      {project.cover ? (
        <figure className="project-cover">
          <Image src={project.cover} alt={project.title} fill sizes="100vw" priority />
        </figure>
      ) : (
        <div className="project-cover project-cover-empty">
          <strong>1 HP</strong>
          <small>還沒結束 — 獨立開發中</small>
        </div>
      )}

      <div className="project-columns">
        <section>
          <h2>挑戰 Challenge</h2>
          <p>{project.challenge}</p>
        </section>
        <section>
          <h2>我的角色 Role</h2>
          <p>{project.role}</p>
        </section>
      </div>

      <section className="project-process">
        <h2>過程 Process</h2>
        <ol>
          {project.process.map((step, i) => (
            <li key={step.slice(0, 16)}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {project.gallery.length > 0 ? (
        <div className="project-gallery">
          {project.gallery.map((image) => (
            <figure key={image.src} className={image.wide ? "gallery-wide" : image.tall ? "gallery-tall" : undefined}>
              <span className="gallery-media">
                <Image src={image.src} alt={image.caption} fill sizes={image.wide ? "100vw" : "(max-width: 860px) 100vw, 50vw"} />
              </span>
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      <section className="project-outcome">
        <h2>成果與心得 Outcome</h2>
        <p>{project.outcome}</p>
        <blockquote>{project.lesson}</blockquote>
      </section>

      <section className="project-retro">
        <h2>回顧重製 Retrospective</h2>
        <p>{project.retrospective}</p>
      </section>

      <Link href={`/work/${next.slug}`} className="next-project">
        <small>Next case {next.index}</small>
        <strong>
          {next.title} <span aria-hidden>→</span>
        </strong>
      </Link>
    </article>
  );
}
