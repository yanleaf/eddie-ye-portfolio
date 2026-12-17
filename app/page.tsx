import Image from "next/image";
import Link from "next/link";
import { getPortfolioContent } from "@/lib/content";

export default async function HomePage() {
  const { profile, stats, services, skills, tools, retrospective, experience, projects } =
    await getPortfolioContent();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <p className="eyebrow">
          {profile.titleEn} — {profile.basedEn}
        </p>
        <h1>
          {profile.heroLead}
          <br />
          <em>{profile.heroLeadAccent}</em>
          <span className="accent-dot">。</span>
        </h1>

        <dl className="hero-meta">
          <div>
            <dt>Based 所在地</dt>
            <dd>{profile.based}</dd>
          </div>
          <div>
            <dt>Focus 專注</dt>
            <dd>{profile.focus}</dd>
          </div>
          <div>
            <dt>Experience 經驗</dt>
            <dd>{profile.experience}</dd>
          </div>
          <div>
            <dt>Open for 目前狀態</dt>
            <dd>{profile.openFor}</dd>
          </div>
        </dl>

        <div className="hero-intro">
          <figure className="portrait">
            <Image
              src={profile.portrait}
              alt={`${profile.nameEn} ${profile.nameZh}`}
              fill
              sizes="(max-width: 860px) 100vw, 42vw"
              priority
            />
          </figure>
          <div className="hero-intro-text">
            <p className="lead">{profile.heroIntro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                看案例 ↓
              </a>
              <a className="button" href="#experience">
                我的經歷
              </a>
            </div>
            <ul className="stats">
              {stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Selected work ---------- */}
      <section className="section" id="work">
        <div className="section-head">
          <h2>Selected work</h2>
        </div>

        <div className="work-grid">
          {projects.map((project, i) => (
            <article key={project.slug} className={i === 0 ? "work-card work-card-wide" : "work-card"}>
              <Link href={`/work/${project.slug}`} className="work-media" aria-label={project.title}>
                {project.cover ? (
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    sizes={i === 0 ? "100vw" : "(max-width: 860px) 100vw, 50vw"}
                  />
                ) : (
                  <span className="work-media-empty">
                    <strong>1 HP</strong>
                    <small>還沒結束 — 獨立開發中</small>
                  </span>
                )}
              </Link>
              <div className="work-info">
                <p className="work-label">
                  {project.index} · {project.label}
                </p>
                <h3>
                  <Link href={`/work/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className="work-summary">{project.summary}</p>
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- What I do ---------- */}
      <section className="section">
        <div className="section-head">
          <h2>What I do</h2>
        </div>
        <ol className="service-list">
          {services.map((service, i) => (
            <li key={service.title}>
              <span className="service-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>
                {service.title}
                <small>{service.titleZh}</small>
              </h3>
              <p>{service.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Skills ---------- */}
      <section className="section" id="skills">
        <div className="section-head">
          <h2>Skills</h2>
        </div>
        <div className="skill-groups">
          {skills.map((group, i) => (
            <article key={group.group} className="skill-group">
              <p className="skill-index">{String(i + 1).padStart(2, "0")}</p>
              <h3>
                {group.group}
                <small>{group.groupZh}</small>
              </h3>
              <ul className="tags skill-tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Tools ---------- */}
      <section className="section" id="tools">
        <div className="section-head">
          <h2>Tools</h2>
        </div>
        <ul className="tool-grid">
          {tools.map((tool) => (
            <li key={tool.name} className="tool-card">
              <p className="tool-category">{tool.category}</p>
              <h3>{tool.name}</h3>
              <p className="tool-use">{tool.use}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Retrospective ---------- */}
      <section className="section" id="retrospective">
        <div className="section-head">
          <h2>Retrospective</h2>
        </div>
        <p className="retro-statement">{retrospective.statement}</p>
        <p className="retro-body">{retrospective.body}</p>
        <ol className="service-list retro-steps">
          {retrospective.steps.map((step, i) => (
            <li key={step.title}>
              <span className="service-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Philosophy ---------- */}
      <section className="philosophy">
        <blockquote>「{profile.philosophy}」</blockquote>
        <p>{profile.philosophyBody}</p>
      </section>

      {/* ---------- Experience ---------- */}
      <section className="section" id="experience">
        <div className="section-head">
          <h2>Experience</h2>
        </div>
        <ol className="experience-list">
          {experience.map((job) => (
            <li key={`${job.org}-${job.period}`}>
              <p className="experience-period">{job.period}</p>
              <div>
                <h3>
                  {job.org} <small>{job.role}</small>
                </h3>
                <p>{job.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- About ---------- */}
      <section className="section about" id="about">
        <div className="section-head">
          <h2>About</h2>
        </div>
        <div className="about-grid">
          <div className="about-text">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 12)}>{paragraph}</p>
            ))}
          </div>
          <dl className="fact-list">
            <div>
              <dt>姓名</dt>
              <dd>
                {profile.nameZh} {profile.nameEn}
              </dd>
            </div>
            <div>
              <dt>所在地</dt>
              <dd>{profile.based}</dd>
            </div>
            <div>
              <dt>目標職務</dt>
              <dd>{profile.openFor}</dd>
            </div>
            <div>
              <dt>經驗</dt>
              <dd>{profile.experience}</dd>
            </div>
            <div>
              <dt>狀態</dt>
              <dd>可隨時到職</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
