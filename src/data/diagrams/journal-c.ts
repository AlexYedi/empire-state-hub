// Journal figures, part C (Aug–Dec 2026). Every node, number and caption comes from the journal entry it sits
// on (src/data/build-journal.json); nothing is drawn that the prose doesn't state. Picked and sketched by a
// three-model council (Claude, Gemini, Codex) on 2026-12-04, then decided by Alex.
import type { DiagramSpec } from "@/components/diagram/types";
import { n } from "./helpers";

export const JOURNAL_FIGURES_C = {
  "content-council": {
    type: "graph",
    width: 820,
    aspect: 0.5,
    nodes: [
      { ...n("draft", "Claude drafts", { sub: "3 variants, one per reader" }), x: 0, y: 8 },
      { ...n("edit", "Gemini + Codex edit", { sub: "spans cite rule IDs" }), x: 34, y: 8 },
      { ...n("rank", "all three rank blind"), x: 67, y: 8 },
      { ...n("counts", "ballot counts only if it quotes the deciding sentence", { accent: true }), x: 100, y: 8 },
      { ...n("pack", "editor pack", { kind: "store" }), x: 34, y: 55 },
      { ...n("rubric", "ranking rubric", { kind: "store" }), x: 67, y: 55 },
      { ...n("registry", "style guide v3", { kind: "store", accent: true, sub: "61 rules · one registry · stale check" }), x: 50, y: 96 },
    ],
    edges: [
      { from: "draft", to: "edit" },
      { from: "edit", to: "rank" },
      { from: "rank", to: "counts", accent: true },
      { from: "registry", to: "pack", label: "compiles" },
      { from: "registry", to: "rubric", label: "compiles" },
      { from: "pack", to: "edit" },
      { from: "rubric", to: "rank" },
    ],
    trace: {
      always: ["registry", "pack", "rubric"],
      steps: [
        { label: "Claude drafts three variants, one per reader.", nodes: ["draft"] },
        { label: "Gemini and Codex edit in spans, each citing the rule it applies.", nodes: ["draft", "edit"] },
        { label: "All three models rank the variants blind, against the same rules.", nodes: ["edit", "rank"] },
        { label: "A ballot only counts if it quotes the sentence that decided it.", nodes: ["rank", "counts"] },
      ],
    },
    caption:
      "Content goes through one loop with three authors. Claude drafts, Gemini and Codex edit, all three rank blind, and a ballot only counts if it quotes the sentence that decided it. Underneath, one 61-rule registry compiles into both the editors' pack and the ranking rubric, with a check that fails if either goes stale, so the rules the editors apply and the rules the rankers judge by can't drift apart.",
  },

  "governance-pile": {
    type: "bars",
    panels: [
      {
        title: "Governance files in the repo, all time",
        bars: [
          { label: "added", value: 357, accent: true },
          { label: "deleted", value: 15, muted: true },
        ],
      },
    ],
    caption:
      "Nothing ever removed a rule, so the pile only grew. The same day's deletion took the project instructions from 6,400 words to 1,770 and eleven hooks down to one.",
  },

  "one-way-sync": {
    type: "graph",
    width: 760,
    aspect: 0.48,
    nodes: [
      { ...n("laptop", "laptop", { kind: "pill" }), x: 0, y: 30 },
      { ...n("mini", "Mac mini", { kind: "pill", sub: "always-on job runner" }), x: 100, y: 30 },
      { ...n("inbox", "inbox", { kind: "store", sub: "the mini's notes" }), x: 68, y: 92 },
      { ...n("decide", "clear cases promoted automatically", { accent: true, sub: "the rest come to me" }), x: 30, y: 92 },
      { ...n("parity", "daily parity check + /freshen: how stale is this session?", { kind: "note" }), x: 50, y: 0 },
    ],
    edges: [
      { from: "laptop", to: "mini", label: "private inputs + memory · one way", accent: true },
      { from: "mini", to: "inbox" },
      { from: "inbox", to: "decide" },
      { from: "decide", to: "laptop", label: "promote" },
    ],
    caption:
      "Sync runs one way. Private inputs and memory go from the laptop to the Mac mini. The mini's notes come back only through an inbox: a reviewer promotes the clear cases automatically when it is at least 80% confident, and the rest come to me, because continuous two-way sync is the failure people kept reporting. A daily parity check and /freshen tell any session how stale it is.",
  },

  "pii-tiers": {
    type: "graph",
    width: 760,
    aspect: 0.46,
    nodes: [
      { ...n("notion", "Notion", { sub: "only contact detail I supplied" }), x: 0, y: 8 },
      { ...n("spine", "Supabase spine", { kind: "store", accent: true, sub: "never an email or phone" }), x: 50, y: 8 },
      { ...n("hub", "public hub", { sub: "aggregates + public figures" }), x: 100, y: 8 },
      { ...n("client", "spine_client.py", { accent: true, sub: "allowlists · email/phone scan · hard-fail" }), x: 50, y: 55 },
      { ...n("writers", "six copy-pasted writers", { kind: "ghost" }), x: 50, y: 98 },
    ],
    edges: [
      { from: "client", to: "spine", label: "the only write path", accent: true },
      { from: "writers", to: "client", label: "folded in", dashed: true },
    ],
    caption:
      "Three tiers, one write path. Notion may hold contact detail only when I supplied it; the Supabase spine holds professional-public identity and never an email or phone; the hub carries aggregates and public figures. Every write to the spine goes through spine_client.py, which fails hard instead of warning, and six copy-pasted writers were folded into it.",
  },

  "recording-to-posts": {
    type: "graph",
    width: 820,
    aspect: 0.42,
    nodes: [
      { ...n("rec", "62-minute recording", { kind: "store" }), x: 0, y: 10 },
      { ...n("scribe", "re-transcribed with Scribe", { sub: "seeded with the guest list" }), x: 33, y: 10 },
      { ...n("bank", "quote bank", { kind: "store", sub: "verbatim or paraphrase" }), x: 67, y: 10 },
      { ...n("drafts", "3 posts + 3 carousels", { accent: true }), x: 100, y: 10 },
      { ...n("checkers", "two read-only checkers", { accent: true }), x: 88, y: 92 },
      { ...n("c1", "caught: two slide paraphrases sitting inside quote marks", { kind: "note" }), x: 14, y: 92 },
      { ...n("c2", "cut: a “$78M a year” figure, before it reached a draft", { kind: "note" }), x: 51, y: 92 },
    ],
    edges: [
      { from: "rec", to: "scribe" },
      { from: "scribe", to: "bank" },
      { from: "bank", to: "drafts" },
      { from: "checkers", to: "drafts", dashed: true },
    ],
    caption:
      "A 62-minute recording became three posts and three carousels. The recorder app turned “MeritFirst” into “Mary First”, so the audio was re-transcribed with the guest list as a seed, and every quote in the bank is tagged safe to quote word for word, or paraphrase only. Two independent read-only checkers caught what drafting missed. The recap, a surname and the personality lines stayed mine on purpose.",
  },

  "correction-seam": {
    type: "compare",
    left: {
      title: "Before · the correction sat beside the brief",
      spec: {
        type: "flow",
        vertical: true,
        steps: [
          [n("research", "research pass"), n("brief", "original brief", { kind: "store" })],
          [n("side", "side document", { kind: "store", sub: "the correction" }), n("content", "content step")],
          [n("gap", "never read by the content step", { kind: "ghost" }), n("post", "post", { muted: true, sub: "can carry the old fact" })],
        ],
        edgeLabels: { "research>side": "corrects" },
      },
    },
    right: {
      title: "After · one brief, corrected in place",
      spec: {
        type: "flow",
        vertical: true,
        steps: [
          n("rerun", "re-run"),
          n("brief2", "brief, updated in place", { kind: "store", sub: "with an audit note" }),
          n("dna", "do-not-assert list", { accent: true, sub: "every flagged or unverified claim" }),
          [n("drop", "drop"), n("attr", "attribute to a primary source"), n("soften", "soften to my own observation")],
        ],
      },
    },
    caption:
      "A fact the research pass had corrected could still reach the post, because the correction lived in a side document while the content step read the original brief. Now a re-run updates the brief in place with an audit note, and every flagged or unverified claim lands on a do-not-assert list where it is dropped, attributed to a primary source, or softened to my own observation.",
  },

  "lethal-trifecta": {
    type: "compare",
    left: {
      title: "Before · all three at once",
      spec: {
        type: "layers",
        layers: [
          {
            label: "three web-research agents",
            items: [
              n("untrusted", "reads untrusted pages"),
              n("read", "reads local files", { accent: true }),
              n("out", "has an outbound channel"),
            ],
          },
        ],
      },
    },
    right: {
      title: "After · one tool removed",
      spec: {
        type: "layers",
        layers: [
          {
            label: "the same agents",
            items: [
              n("untrusted2", "reads untrusted pages"),
              n("read2", "local file access removed", { kind: "ghost" }),
              n("out2", "has an outbound channel"),
            ],
          },
        ],
      },
    },
    caption:
      "Simon Willison calls it the lethal trifecta: an agent that handles untrusted content, can read private data, and can send data out. Three web-research agents held all three. They never needed to read local files, so taking that one tool away broke the combination.",
  },

  "claim-traceability": {
    type: "compare",
    left: {
      title: "A truth test · 20 Nov, before",
      spec: {
        type: "flow",
        vertical: true,
        steps: [
          n("claim", "web claim"),
          n("verdict", "judge says “supported”?", { kind: "diamond" }),
          n("stall", "every new claim stalls", { muted: true, sub: "nothing was writing verdicts" }),
        ],
      },
    },
    right: {
      title: "A traceability test · 20–22 Nov",
      spec: {
        type: "flow",
        vertical: true,
        steps: [
          n("fetch", "page text fetched by code", { sub: "added 22 Nov" }),
          n("quote", "up to 25 words copied verbatim"),
          n("write", "claim written from the quote", { sub: "added 22 Nov" }),
          n("match", "code checks the quote against the page", { accent: true }),
          n("figs", "figures missing from the quote flagged", { accent: true, sub: "added 22 Nov" }),
        ],
      },
    },
    caption:
      "The policy asks whether the source says it, not whether it's true. The first gate waited on a judge's verdict that nothing was writing, so every new research claim stalled. Its replacement is deterministic: a verbatim quote of up to 25 words, checked by code against the page. Two days later the claim had to be written from that quote, the quote re-taken from page text that code fetched, and any figure missing from the quote flagged.",
  },

  "notion-readback": {
    type: "compare",
    left: {
      title: "Before · grading its own homework",
      spec: {
        type: "flow",
        vertical: true,
        steps: [
          n("write", "model writes the page"),
          n("readback", "same model reads it back"),
          n("slip", "dropped properties and retyped text get through", { muted: true }),
        ],
      },
    },
    right: {
      title: "After · no model holds the red pen",
      spec: {
        type: "flow",
        vertical: true,
        steps: [
          [n("props", "properties call"), n("body", "body call")],
          n("check", "check with no model in it", { accent: true, sub: "re-reads every recorded write" }),
          n("fail", "fails on any mismatch with the payload", { accent: true }),
        ],
      },
    },
    caption:
      "The Notion writer's read-back used the same model that made the write, so dropped properties and retyped text got through. Now properties and body go in separate calls, and a check with no model in it re-reads every recorded write and fails when either doesn't match the payload.",
  },

  "claims-linked": {
    type: "bars",
    panels: [
      {
        title: "Research claims linked to a company or person (3,543)",
        max: 100,
        bars: [
          { label: "before the backfill", value: 55, display: "55%", muted: true },
          { label: "after", value: 82, display: "82%", accent: true },
        ],
      },
    ],
    caption:
      "A backfill re-audited 1,946 old topic links, with Claude Fable adjudicating the 783 disputed ones, and lifted the research claims linked to a company or person from 55% to 82%.",
  },

  "ab-to-repair": {
    type: "flow",
    vertical: true,
    steps: [
      n("ab", "blind A/B", { sub: "two clean events · two blind raters" }),
      [
        n("material", "new graph won on material"),
        n("packaging", "old pull won on packaging", { sub: "speaker-named questions" }),
      ],
      n("rule", "pre-registered rule: the new graph lost", { kind: "diamond" }),
      n("merge", "question banks merged into the graph", { sub: "220 banks · 795 questions" }),
      n("rerun", "rerun surfaces the exact question the old system won on", { accent: true }),
    ],
    caption:
      "The blind comparison lost by the rule I'd set in advance, and I said so. The real finding was that each side was good at something different, so the work became merging them: questions became first-class claims in the graph, and re-running the test surfaced the exact question the old system had won on. That rerun is a check, not a new verdict.",
  },
} satisfies Record<string, DiagramSpec>;
