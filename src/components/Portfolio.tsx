import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/tr";
import { profile } from "@/data/profile";
import { aiProjects, type AiProject } from "@/data/aiProjects";
import { mobileProducts, otherProjects, pastProjects, type Project } from "@/data/projects";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { education } from "@/data/education";
import { formatMonth, formatPercent, t } from "@/lib/i18n";
import { LocaleSwitch } from "./LocaleSwitch";
import { ContactForm } from "./ContactForm";

type Props = { locale: Locale; dict: Dictionary };

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .join("");

function AiCard({ p, locale, dict }: Props & { p: AiProject }) {
  return (
    <article className="ft" id={p.slug}>
      <div className={`band tone-${p.tone}`}>
        <h3>{p.name}</h3>
        <span className="status">{t(p.status, locale)}</span>
      </div>
      <div className={p.chart || p.headline ? "over" : "over solo"}>
        <div>
          <p className="key">{t(p.intro, locale)}</p>
          {p.result && <p className="result">{t(p.result, locale)}</p>}
        </div>
        {p.chart && (
          <figure>
            <figcaption>{t(p.chart.title, locale)}</figcaption>
            <ul className="chart">
              {p.chart.bars.map((c) => (
                <li key={c.value} style={{ height: `${c.value}%` }}>
                  {formatPercent(c.value, locale)}
                  <small>{c.label}</small>
                  {c.detail && <small>{c.detail}</small>}
                </li>
              ))}
            </ul>
            <p className="held">
              {t(p.chart.note.label, locale)}: <b>{formatPercent(p.chart.note.value, locale)}</b>
            </p>
          </figure>
        )}
        {p.headline && (
          <p className="headline">
            <b>{t(p.headline.value, locale)}</b>
            {t(p.headline.caption, locale)}
          </p>
        )}
      </div>
      <p className="links">
        {p.links.map((l) => (
          <a key={l.url} className="ob" href={l.url} target="_blank" rel="noopener noreferrer">
            {dict.ai[l.kind]}
          </a>
        ))}
      </p>
      <details>
        <summary>{dict.ai.details}</summary>
        <dl className="more">
          {p.problem && (
            <>
              <dt>{dict.ai.problem}</dt>
              <dd>{t(p.problem, locale)}</dd>
            </>
          )}
          <dt>{dict.ai.work}</dt>
          <dd>
            <ul>
              {p.work.map((w) => (
                <li key={w.en}>{t(w, locale)}</li>
              ))}
            </ul>
          </dd>
          {p.measurement && (
            <>
              <dt>{dict.ai.measurement}</dt>
              <dd>{t(p.measurement, locale)}</dd>
            </>
          )}
          {p.highlights && (
            <>
              <dt>{dict.ai.highlights}</dt>
              <dd>
                <ul>
                  {p.highlights.map((h) => (
                    <li key={h.en}>{t(h, locale)}</li>
                  ))}
                </ul>
              </dd>
            </>
          )}
          {p.tech && (
            <>
              <dt>{dict.ai.tech}</dt>
              <dd>{p.tech.join(", ")}</dd>
            </>
          )}
        </dl>
      </details>
    </article>
  );
}

function ProjectCards({ items, locale, dict }: Props & { items: Project[] }) {
  return (
    <ul className="cards">
      {items.map((p) => (
        <li key={p.slug} className="box">
          <i style={{ background: p.accent }} aria-hidden>
            {p.name.replace("Turkcell ", "")[0]}
          </i>
          <div>
            <h3>{p.name}</h3>
            <p>{t(p.description, locale)}</p>
            <small>{[...p.tech, p.status && dict.projects.status[p.status]].filter(Boolean).join(" · ")}</small>
            {(Object.entries(p.links) as [keyof typeof p.links, string][]).map(([kind, href]) => (
              <a key={kind} className="u" href={href} target="_blank" rel="noopener noreferrer">
                {dict.projects[kind]}
              </a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Portfolio({ locale, dict }: Props) {
  const [first, ...rest] = profile.name.split(" ");
  const period = (start: string, end?: string) =>
    `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : dict.experience.present}`;

  return (
    <div className="shell">
      <header className="side">
        {profile.photo ? (
          <Image className="photo" src={profile.photo} alt={dict.hero.photoAlt} width={124} height={124} loading="eager" />
        ) : (
          <div className="photo" aria-hidden>
            {initials}
          </div>
        )}
        <h1>
          {dict.hero.greeting}{" "}
          <em>
            {first} {rest.join(" ")}.
          </em>
        </h1>
        <p className="headline-roles">{profile.headline}</p>
        <p className="sum">{t(profile.summary, locale)}</p>
        <p className="loc">{t(profile.location, locale)}</p>
        <nav aria-label={dict.nav.label}>
          <a href="#ai">{dict.nav.ai}</a>
          <a href="#projects">{dict.nav.projects}</a>
          <a href="#experience">{dict.nav.experience}</a>
          <a href="#skills">{dict.nav.skills}</a>
        </nav>
        <div className="acts">
          <a className="ob fill" href="#contact">
            {dict.hero.contact}
          </a>
          <a className="ob" href={profile.cv[locale]} download>
            {dict.hero.cv}
          </a>
          <a className="ob" href={profile.cv.mobile} download>
            {dict.hero.cvMobile}
          </a>
          <a className="ob" href={profile.social.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="ob" href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <LocaleSwitch locale={locale} label={dict.lang.switch} short={dict.lang.short} />
        </div>
      </header>

      <main>
        <section id="ai">
          <h2>{dict.ai.title}</h2>
          {aiProjects.map((p) => (
            <AiCard key={p.slug} p={p} locale={locale} dict={dict} />
          ))}
        </section>

        <section id="projects">
          <h2>{dict.projects.title}</h2>
          <ProjectCards items={mobileProducts} locale={locale} dict={dict} />
          <h3 className="subhead">{dict.projects.other}</h3>
          <ProjectCards items={otherProjects} locale={locale} dict={dict} />
          <details className="earlier">
            <summary>{dict.projects.earlier}</summary>
            <ul className="rows">
              {pastProjects.map((p) => (
                <li key={`${p.name}-${p.year}`} className="row">
                  <div>
                    <b>{p.name}</b>
                    <time>{p.year}</time>
                  </div>
                  <p>
                    {t(p.description, locale)} <span className="muted">{p.platform}</span>
                  </p>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section id="experience">
          <h2>{dict.experience.title}</h2>
          <ul className="rows">
            {experience.map((job) => (
              <li key={job.company} className="row">
                <div>
                  <b>{job.company}</b>
                  <time>{period(job.start, job.end)}</time>
                </div>
                <p>{t(job.summary, locale)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills">
          <h2>{dict.skills.title}</h2>
          <ul className="rows">
            {skills.map((s) => (
              <li key={s.group.en} className="row">
                <b>{t(s.group, locale)}</b>
                <p>{t(s.items, locale)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="education">
          <h2>{dict.education.title}</h2>
          <ul className="rows">
            {education.map((e) => (
              <li key={e.title.en} className="row">
                <div>
                  <b>{t(e.title, locale)}</b>
                  <time>{t(e.period, locale)}</time>
                </div>
                <p>
                  {t(e.detail, locale)}
                  {e.url && (
                    <>
                      <br />
                      <a className="u" href={e.url} target="_blank" rel="noopener noreferrer">
                        {dict.education.certificate}
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact">
          <h2>{dict.contact.title}</h2>
          <p>{dict.contact.subtitle}</p>
          <ContactForm dict={dict} email={profile.email} />
        </section>

        <footer>© {new Date().getFullYear()} {profile.name}</footer>
      </main>
    </div>
  );
}
