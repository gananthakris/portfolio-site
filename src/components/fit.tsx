"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { checkFit, PROFILE, ROLES, type Evidence, type FitResult } from "@/content";

type FitState = {
  result: FitResult | null;
  description: string;
  run: (text: string, roleId?: string) => void;
  clear: () => void;
  order: Map<string, number>;
};

const FitContext = createContext<FitState | null>(null);

export function useFit() {
  const ctx = useContext(FitContext);
  if (!ctx) throw new Error("useFit outside FitProvider");
  return ctx;
}

export function FitProvider({ children }: { children: React.ReactNode }) {
  const [result, setResult] = useState<FitResult | null>(null);
  const [description, setDescription] = useState("");

  const order = useMemo(() => {
    const map = new Map<string, number>();
    if (!result) return map;
    // Stagger the highlighter in page order so it sweeps top to bottom.
    const ids = Array.from(document.querySelectorAll<HTMLElement>("[data-evidence]")).map((el) => el.dataset.evidence!);
    ids.filter((id) => result.evidenceIds.has(id)).forEach((id, i) => map.set(id, i));
    return map;
  }, [result]);

  const run = (text: string, roleId?: string) => {
    setDescription(text);
    setResult(text.trim() ? checkFit(text) : null);
    const url = new URL(window.location.href);
    if (roleId) url.searchParams.set("for", roleId);
    else url.searchParams.delete("for");
    window.history.replaceState(null, "", url);
  };

  const clear = () => {
    setResult(null);
    setDescription("");
    const url = new URL(window.location.href);
    url.searchParams.delete("for");
    window.history.replaceState(null, "", url);
  };

  return <FitContext.Provider value={{ result, description, run, clear, order }}>{children}</FitContext.Provider>;
}

/** One line of evidence. Gets highlighted, with a margin note, when it answers the visitor's job. */
export function Line({ item }: { item: Evidence }) {
  const { result, order } = useFit();
  const notes = result?.notes.get(item.id);
  return (
    <li
      id={`ev-${item.id}`}
      data-evidence={item.id}
      className={notes ? "line is-marked" : "line"}
      style={{ "--i": order.get(item.id) ?? 0 } as React.CSSProperties}
    >
      <span className="mark">{item.text}</span>
      {notes && <span className="pen">{notes.join(", ")}</span>}
    </li>
  );
}

export function FitCheck() {
  const { run, clear, result } = useFit();
  const [text, setText] = useState("");
  const [role, setRole] = useState<string | undefined>();
  const started = useRef(false);

  // A shared link like gokulai.dev/?for=fde opens with that role already checked.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const preset = ROLES.find((r) => r.id === new URLSearchParams(window.location.search).get("for"));
    if (!preset) return;
    const frame = requestAnimationFrame(() => {
      setRole(preset.id);
      setText(preset.text);
      run(preset.text, preset.id);
    });
    return () => cancelAnimationFrame(frame);
  }, [run]);

  const choose = (id: string) => {
    const preset = ROLES.find((r) => r.id === id)!;
    setRole(id);
    setText(preset.text);
    run(preset.text, id);
    requestAnimationFrame(() => document.getElementById("fit")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    run(text, role && ROLES.find((r) => r.id === role)?.text === text ? role : undefined);
    requestAnimationFrame(() => document.getElementById("fit")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <form className="check" onSubmit={submit} aria-labelledby="check-title">
      <h2 id="check-title" className="check-title">Hiring? Check the fit.</h2>
      <p className="check-lede">
        Paste your job description. This page marks every line of my work that answers it, and tells you plainly what I
        haven&apos;t done.
      </p>
      <label htmlFor="jd" className="sr-only">Job description</label>
      <textarea
        id="jd"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setRole(undefined);
        }}
        rows={6}
        placeholder="Paste the job description here"
      />
      <div className="check-actions">
        <button type="submit" className="btn btn-ink" disabled={!text.trim()}>
          Check the fit
        </button>
        {result && (
          <button
            type="button"
            className="btn btn-plain"
            onClick={() => {
              setText("");
              setRole(undefined);
              clear();
            }}
          >
            Clear
          </button>
        )}
      </div>
      <p className="check-or">No description handy? Try a role:</p>
      <div className="roles" role="group" aria-label="Example roles">
        {ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            className={role === r.id ? "role is-on" : "role"}
            aria-pressed={role === r.id}
            onClick={() => choose(r.id)}
          >
            {r.label}
          </button>
        ))}
      </div>
      <p className="check-fine">Runs in your browser. Nothing you paste is sent anywhere.</p>
    </form>
  );
}

export function FitReport() {
  const { result, description } = useFit();
  if (!result) return <div id="fit" />;

  const proved = result.matched.filter((m) => m.evidence.length);
  const title = description.trim().split(/[.\n]/)[0].slice(0, 80);
  const subject = `About a role: ${title}`;
  const body = [
    "Hi Gokul,",
    "",
    `I'm hiring for: ${title}`,
    proved.length ? `Your fit check matched: ${proved.map((m) => m.skill.label).join(", ")}.` : "",
    "",
    "",
  ].join("\n");
  const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <section id="fit" className="report" aria-live="polite" aria-labelledby="report-title">
      <div className="wrap">
        <h2 id="report-title" className="report-title">
          {proved.length
            ? result.gaps.length
              ? `Your description asks for ${proved.length + result.gaps.length} things. I've shipped work for ${proved.length} of them, and ${result.gaps.length} ${result.gaps.length === 1 ? "is a gap" : "are gaps"} I'll be straight about.`
              : `Your description asks for ${proved.length} things. I've shipped work for all ${proved.length}.`
            : "Nothing in that description matched work I've shipped. Try pasting the full posting, including responsibilities."}
        </h2>
        {proved.length > 0 && (
          <p className="report-hint">The matching lines are highlighted on this page, with the requirement they answer in red.</p>
        )}
        <div className="report-grid">
          {proved.length > 0 && (
            <div>
              <h3 className="report-h">Where I match</h3>
              <dl className="matches">
                {proved.map(({ skill, evidence }) => (
                  <div key={skill.id} className="match">
                    <dt>{skill.label}</dt>
                    {evidence.slice(0, 2).map((e) => (
                      <dd key={e.id}>
                        <a href={`#ev-${e.id}`}>{e.text}</a>
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </div>
          )}
          <div className="report-side">
            {result.gaps.length > 0 && (
              <>
                <h3 className="report-h">Not yet</h3>
                <dl className="gaps">
                  {result.gaps.map((g) => (
                    <div key={g.id}>
                      <dt>{g.label}</dt>
                      <dd>{g.note}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            <div className="report-cta">
              <a className="btn btn-ink" href={mailto}>
                Email me about this role
              </a>
              <a className="btn btn-plain" href={PROFILE.resume} target="_blank" rel="noopener">
                Open my resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
