"use client";

import type React from "react";
import { useLens } from "@/components/lens-provider";
import JOURNAL from "@/data/build-journal.json";
import { journalFigures, journalPatternLinks, journalPatterns } from "@/data/diagrams";
import { Figure } from "@/components/diagram/figure";

type Shipped = { repo: string; num: number; title: string; url: string };
type Metrics = {
  prs: number;
  commits: number;
};
type Section = { label: string; body: string };
type FoundAfter = {
  title: string;
  by: string;
  year: string;
  url: string;
  relation: string;
  note: string;
};
type Entry = {
  date: string;
  headline: string;
  summary: string;
  curated: boolean;
  shipped: Shipped[];
  linear: string[];
  metrics: Metrics;
  // Reasoning rewrite (5 Dec): a rewritten entry carries these; older entries render as before.
  tier?: "memo" | "log";
  lead?: string;
  sections?: Section[];
  found_after?: FoundAfter[];
};

// Inline [text](https://…) links in section prose; everything else is plain text.
const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
function Prose({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    out.push(text.slice(last, m.index));
    out.push(
      <a
        key={m.index}
        href={m[2]}
        target="_blank"
        rel="noreferrer"
        className="text-accent underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none"
      >
        {m[1]}
      </a>,
    );
    last = (m.index ?? 0) + m[0].length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

const fmtDate = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export default function JournalPage() {
  const { lens } = useLens();
  const ed = lens === "editorial";
  const entries = JOURNAL.entries as Entry[];
  const totalPrs = entries.reduce((n, e) => n + e.metrics.prs, 0);
  const memos = entries.filter((e) => e.tier === "memo");

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">
        {ed ? "The work, as it happened" : "journal"}
      </p>
      <h1
        className={
          ed
            ? "mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl"
            : "mt-4 font-mono text-3xl font-semibold tracking-tight sm:text-4xl"
        }
      >
        {ed ? "Build journal." : "Build log, live."}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        {entries.length} build days · {totalPrs} PRs shipped. Facts auto-assembled from git history;
        the summaries are curated. Nothing here asserts what the data doesn&apos;t show.
      </p>
      <p className="mt-1 font-mono text-[11px] text-muted">
        generated {new Date(JOURNAL.generated_at).toISOString().slice(0, 10)} · since {JOURNAL.since}
      </p>

      {memos.length > 0 && (
        <section aria-labelledby="key-decisions" className="mt-12">
          <h2 id="key-decisions" className="font-mono text-xs uppercase tracking-widest text-muted">
            Key decisions
          </h2>
          <ul className="mt-4 space-y-4">
            {memos.map((e) => (
              <li key={e.date}>
                <a href={`#day-${e.date}`} className="group block focus-visible:outline-none">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted">{fmtDate(e.date)}</span>
                  <span className="mt-0.5 block text-sm font-semibold tracking-tight group-hover:text-accent group-focus-visible:text-accent">
                    {e.headline}
                  </span>
                  {e.lead && <span className="mt-0.5 block text-sm leading-relaxed text-fg/80">{e.lead}</span>}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="patterns" className="mt-12">
        <h2 id="patterns" className="font-mono text-xs uppercase tracking-widest text-muted">
          Patterns across the journal
        </h2>
        {journalPatterns().map((p) => (
          <div key={p.id} id={p.anchor} className="mt-6 scroll-mt-24">
            <h3 className={ed ? "font-display text-lg tracking-tight" : "text-sm font-semibold tracking-tight"}>
              {p.title}
            </h3>
            <Figure id={p.id} spec={p.spec} />
          </div>
        ))}
      </section>

      <ol className="mt-14 space-y-12 border-l border-border pl-6">
        {entries.map((e) => (
          <li key={e.date} id={`day-${e.date}`} className="relative scroll-mt-24">
            <span className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full bg-accent" />
            <div className="flex items-baseline gap-3">
              <time className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {fmtDate(e.date)}
              </time>
              {e.metrics.prs > 0 && (
                <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] tracking-wide text-muted">
                  {e.metrics.prs} PR{e.metrics.prs > 1 ? "s" : ""}
                </span>
              )}
            </div>

            <h2
              className={
                ed
                  ? "mt-2 font-display text-xl tracking-tight sm:text-2xl"
                  : "mt-2 text-base font-semibold tracking-tight"
              }
            >
              {e.headline}
            </h2>

            {e.lead || e.sections ? (
              <div className="mt-2 space-y-4 text-sm leading-relaxed text-fg/90">
                {e.lead && <p>{e.lead}</p>}
                {e.sections?.map((s) => (
                  <div key={s.label}>
                    <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted">{s.label}</h3>
                    {s.body.split("\n\n").map((para, i) => (
                      <p key={i} className="mt-1.5">
                        <Prose text={para} />
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            ) : e.summary ? (
              <p className="mt-2 text-sm leading-relaxed text-fg/90">{e.summary}</p>
            ) : (
              <p className="mt-2 text-sm italic text-muted">
                Summary not yet written — facts below.
              </p>
            )}

            {journalFigures(e.date).map((f) => (
              <Figure key={f.id} id={f.id} spec={f.spec} />
            ))}

            {e.found_after && e.found_after.length > 0 && (
              <div className="mt-4 border-t border-border pt-3 text-sm leading-relaxed text-fg/90">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Found afterwards <span className="normal-case tracking-normal">(not an influence; read after the decision)</span>
                </h3>
                <ul className="mt-1.5 space-y-2">
                  {e.found_after.map((r) => (
                    <li key={r.url}>
                      <span className="font-mono text-[11px] text-muted">{r.relation} · </span>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none"
                      >
                        {r.title}
                      </a>
                      <span className="text-muted">
                        {" "}
                        ({r.by}, {r.year})
                      </span>
                      <span className="block text-fg/80">{r.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {journalPatternLinks(e.date).length > 0 && (
              <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
                <span>Part of:</span>
                {journalPatternLinks(e.date).map((l) => (
                  <a key={l.href} href={l.href} className="text-accent hover:underline focus-visible:underline focus-visible:outline-none">
                    {l.label}
                  </a>
                ))}
              </p>
            )}

            {e.shipped.length > 0 && (
              <ul className="mt-4 space-y-1.5">
                {e.shipped.map((s) => (
                  <li key={s.repo + s.num} className="text-sm">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-baseline gap-2 hover:text-accent focus-visible:text-accent focus-visible:outline-none"
                    >
                      <span className="font-mono text-[11px] text-muted group-hover:text-accent">
                        {s.repo} #{s.num}
                      </span>
                      <span className="text-fg/80 group-hover:text-accent">{s.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {e.linear.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {e.linear.map((ref) => (
                  <span
                    key={ref}
                    className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted"
                  >
                    {ref}
                  </span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>

      <p className="mt-16 border-t border-border pt-6 font-mono text-[11px] leading-relaxed text-muted">
        Regenerated by <span className="text-fg/70">build_journal.py</span> — git history in,
        curated prose merged. Rewritten entries state only what each day&apos;s decision record shows; outside
        reading found after a decision is labelled as such.
      </p>
    </div>
  );
}
