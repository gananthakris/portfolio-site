import Image from "next/image";
import { FitCheck, FitProvider, FitReport, Line } from "@/components/fit";
import { EDUCATION, JOBS, PROCESS, PROFILE, WORK } from "@/content";

export default function Home() {
  return (
    <FitProvider>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>I take work people do by hand and make it run itself.</h1>
            <p className="hero-lede">
              I&apos;m Gokul, an AI and automation engineer. For five years I shipped automations that paid for themselves:
              $300K a year saved at Sagility Health, 10,000 hours a year at TaskUs. Now I build LLM agents that companies can
              trust with real decisions, and I stay until the client&apos;s team runs it without me.
            </p>
            <ul className="facts">
              <li>Open to AI engineer, forward deployed and automation roles</li>
              <li>Based in New York, MS in Computer Science</li>
            </ul>
            <div className="hero-links">
              <a className="btn btn-ink" href="#work">See the work</a>
              <a className="btn btn-plain" href={PROFILE.resume} target="_blank" rel="noopener">Resume (PDF)</a>
            </div>
          </div>
          <FitCheck />
        </div>
      </section>

      <FitReport />

      <section id="work" className="block">
        <div className="wrap">
          <h2 className="h2">Shipped work</h2>
          <p className="h2-lede">Recent builds, with the code, tests and docs you&apos;d get if you hired me for one.</p>
          {WORK.map((w) => (
            <article key={w.id} className="work">
              <div className="work-text">
                <h3 className="h3">
                  {w.name} <span className="tagline">- {w.tagline}</span>
                </h3>
                <p className="work-what">{w.what}</p>
                <p className="work-links">
                  {w.demo && (
                    <a href={w.demo} target="_blank" rel="noopener" className="btn btn-ink">
                      Live demo
                    </a>
                  )}
                  {w.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link">
                      {l.label}
                    </a>
                  ))}
                </p>
                {w.demo && <p className="demo-note">Free hosting: the demo can take up to a minute to wake up.</p>}
                <ul className="lines">
                  {w.evidence.map((e) => (
                    <Line key={e.id} item={e} />
                  ))}
                </ul>
                <p className="stack">Built with {w.stack}</p>
              </div>
              {w.image && (
                <div className="work-shot">
                  <Image
                    src={w.image.src}
                    alt={w.image.alt}
                    width={w.image.width}
                    height={w.image.height}
                    sizes="(min-width: 1000px) 600px, 100vw"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="record" className="block">
        <div className="wrap">
          <h2 className="h2">Track record</h2>
          <p className="h2-lede">Five years of automation in operations-heavy businesses, measured in hours and dollars.</p>
          <div className="jobs">
            {JOBS.map((j) => (
              <article key={j.id} className="job">
                <header className="job-head">
                  <h3 className="h3">{j.org}</h3>
                  <p className="job-role">{j.role}</p>
                  <p className="job-meta">
                    {j.years}, {j.place}
                  </p>
                </header>
                <ul className="lines">
                  {j.evidence.map((e) => (
                    <Line key={e.id} item={e} />
                  ))}
                </ul>
              </article>
            ))}
            <article className="job">
              <header className="job-head">
                <h3 className="h3">Education</h3>
              </header>
              <ul className="lines">
                <Line item={EDUCATION} />
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="process" className="block">
        <div className="wrap">
          <h2 className="h2">How I work with a client</h2>
          <ol className="process">
            {PROCESS.map((p) => (
              <li key={p.step}>
                <h3 className="h3">{p.step}</h3>
                <p>{p.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="block contact">
        <div className="wrap contact-grid">
          <Image src="/Gokul.jpeg" alt="Gokulkrishna A" width={220} height={220} className="portrait" />
          <div>
            <h2 className="h2">Have a process that eats your team&apos;s week?</h2>
            <p className="h2-lede">Tell me about the role or the problem.</p>
            <div className="hero-links">
              <a className="btn btn-ink" href={`mailto:${PROFILE.email}?subject=${encodeURIComponent("Hello from gokulai.dev")}`}>
                Email me
              </a>
              <a className="btn btn-plain" href={PROFILE.linkedin} target="_blank" rel="noopener">LinkedIn</a>
              <a className="btn btn-plain" href={PROFILE.github} target="_blank" rel="noopener">GitHub</a>
            </div>
            <p className="contact-mail">{PROFILE.email}</p>
          </div>
        </div>
      </section>
    </FitProvider>
  );
}
