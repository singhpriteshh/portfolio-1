"use client";
import { ABOUT, ACHIEVEMENTS, CERTS, CORE, FILMS, ME, MILESTONES, SKILLS, WHY } from "@/lib/cine";

/** Reduced-motion version: every section as plain, readable content. */
export default function StaticView() {
  return (
    <div className="c-static">
      <section style={{ background: "var(--bg)", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <p className="c-label">Hi, I&apos;m {ME.first}</p>
        <h1 className="c-serif" style={{ fontSize: "clamp(44px,7vw,100px)", lineHeight: 1, margin: "20px 0" }}>{ME.role[0]}<br /><em>{ME.role[1]}</em></h1>
        <p style={{ color: "var(--dim)", maxWidth: 520 }}>{ME.quote.join("")}</p>
      </section>
      <section className="s-blue">
        <p className="c-label">Why me</p>
        <h2>{WHY.title[0]}<em>{WHY.title[1]}</em></h2>
        <div className="grid3">{WHY.counters.map((c) => <div className="card" key={c.label}><h3>{c.value === null ? "—" : `${c.value}${c.suffix}`}</h3><p>{c.label}</p></div>)}</div>
      </section>
      <section className="s-light">
        <p className="c-label">About me</p>
        <h2>{ABOUT.statement[0]}<em>{ABOUT.statement[1]}</em>{ABOUT.statement[2]}</h2>
        <p style={{ maxWidth: 560, lineHeight: 1.6, opacity: .75 }}>{ABOUT.paragraph}</p>
      </section>
      <section style={{ background: "var(--bg)" }}>
        <p className="c-label">Selected work</p>
        <h2>Now <em>screening</em></h2>
        <div className="grid3">{FILMS.map((f) => <div className="card" key={f.title}><h3>{f.title}</h3><p>{f.blurb}</p></div>)}</div>
      </section>
      <section style={{ background: "var(--bg)" }}>
        <p className="c-label">Core projects</p>
        <div className="grid3">{CORE.map((c) => <div className="card" key={c.key}><p className="c-mono" style={{ color: "var(--b)" }}>{c.kind}</p><h3>{c.name}</h3><p>{c.problem}</p><p>{c.built}</p><p><a href={c.repo} style={{ color: "var(--b)" }}>View on GitHub ↗</a></p></div>)}</div>
      </section>
      <section className="s-white">
        <p className="c-label">Skills</p>
        <h2>The stack, in your hands</h2>
        <div className="pills">{SKILLS.map((s) => <span key={s.label} className={`t${s.tone}`}>{s.label}</span>)}</div>
      </section>
      <section className="s-blue">
        <p className="c-label">Journey</p>
        <h2>Education and <em>experience</em></h2>
        <div className="grid3">{MILESTONES.map((m) => <div className="card" key={m.title}><p className="c-mono">{m.period}</p><h3>{m.title}</h3><p>{m.place}</p></div>)}</div>
      </section>
      <section style={{ background: "var(--bg)" }}>
        <p className="c-label">Recognition</p>
        <h2>The numbers, and the <em>paper</em></h2>
        <div className="grid3">{ACHIEVEMENTS.map((a) => <div className="card" key={a.caption}><h3>{a.value}{a.suffix}</h3><p>{a.caption}</p></div>)}</div>
        {CERTS.some((c) => c.name) && <ul style={{ marginTop: 30 }}>{CERTS.filter((c) => c.name).map((c) => <li key={c.name}>{c.name} — {c.issuer}</li>)}</ul>}
      </section>
      <section style={{ background: "var(--bg)", textAlign: "center" }}>
        <p className="c-label" style={{ justifyContent: "center" }}>Contact</p>
        <h2>Have an idea? Let&apos;s build it <em>calmly.</em></h2>
        <p className="c-mono" style={{ display: "flex", gap: 24, justifyContent: "center" }}>
          <a href={ME.github}>GitHub ↗</a><a href={ME.linkedin}>LinkedIn ↗</a>{ME.resume && <a href={ME.resume}>Resume ↗</a>}
          {ME.email ? <a href={`mailto:${ME.email}`}>{ME.email}</a> : <a href="/freelance#contact">Start a project ↗</a>}
        </p>
      </section>
    </div>
  );
}
