// Figures that span several journal days. They sit once at the top of the journal, and each day they
// draw on links up to them. Every cell and number is taken from the day it cites.
import type { DiagramSpec } from "@/components/diagram/types";
import { n } from "./helpers";

const day = (date: string, text: string) => ({ label: date, href: `#day-${date}`, text });
const cell = (text: string) => ({ label: text, text });

export const JOURNAL_PATTERNS = {
  "rule-to-code": {
    type: "table",
    columns: ["Day", "What I relied on", "What happened", "What replaced it"],
    rows: [
      [
        day("2026-07-22", "22 Jul"),
        cell("Asking the AI reviewers to notice a file that cites a path that no longer exists"),
        cell("It depended on the models noticing"),
        cell("A script that checks every reference"),
      ],
      [
        day("2026-09-15", "15 Sep"),
        cell("A denylist keeping personal mail out of inbox mining"),
        cell("It called itself the primary privacy control, and nothing executed it"),
        cell("A filter on message metadata before any body is opened, and a scan that refuses to start while the list is a draft"),
      ],
      [
        day("2026-09-23", "23 Sep"),
        cell("A freeze on graph writes during an experiment"),
        cell("The freeze was a sentence in a note, and six scripts could write around it"),
        cell("A committed marker, enforced at the one place every writer passes through"),
      ],
      [
        day("2026-10-16", "16 Oct"),
        cell("Ignore rules keyed on file names, to keep talk transcripts out of the public repo"),
        cell("Transcripts from a different export tool slipped past, for the second time"),
        cell("Recorded speech ignored by file type, with only known-good files let back in"),
      ],
      [
        day("2026-11-08", "8 Nov"),
        cell("A post-event run that closed green"),
        cell("A systems analysis found a run could close green with steps silently skipped"),
        cell("A run record and a close-check against the real graph, so a skipped step shows up as a number"),
      ],
      [
        day("2026-11-26", "26 Nov"),
        cell("The Notion writer reading back its own writes"),
        cell("The same model checked its work, so dropped properties and retyped text got through"),
        cell("A check with no model in it, comparing every write with its payload"),
      ],
    ],
    caption:
      "The lesson I keep relearning: a rule you have to remember to follow isn't a rule. Each row is a day when something I trusted turned out to be prose, or a model grading itself, and was replaced by a check that runs whether or not anyone remembers it.",
  },

  "null-baselines": {
    type: "bars",
    panels: [
      {
        title: "Judge agreement · 21 Sep",
        max: 100,
        bars: [
          { label: "the judge", value: 83, display: "83%" },
          { label: "a judge that always says pass", value: 83, display: "83%", muted: true },
        ],
        note: "A tie: the metric was no standard.",
      },
      {
        title: "Output checker vs my labels · 24 Oct",
        max: 57,
        bars: [
          { label: "with the checker", value: 54, display: "54 of 57", accent: true },
          { label: "no checker", value: 37, display: "37 of 57", muted: true },
        ],
        note: "A clear win: it does the first pass now.",
      },
      {
        title: "Themes moving · 11 Nov",
        bars: [
          { label: "themes flagged (of 31)", value: 1, display: "1" },
          { label: "shuffled baseline", value: 2.3, display: "2.3 average", muted: true },
        ],
        note: "Below the noise, so the brief said: no information.",
      },
    ],
    caption:
      "Every metric gets its do-nothing baseline. One tie, one win, one result below noise. Each panel has its own scale, because the units differ.",
  },

  "judging-arc": {
    type: "flow",
    steps: [
      n("two", "two-model judge", { sub: "22 Jul · splits came to me" }),
      n("three", "three-model quorum", { sub: "20 Sep · votes, trust ladder" }),
      n("one", "one reviewer, on demand", { accent: true, sub: "28 Sep · the gates cut" }),
      n("council", "three-model council", { accent: true, sub: "2 Dec · every turn read" }),
    ],
    caption:
      "How I've used other models to check my work. The September machinery stood in for my own judgment: it passed or blocked work, and the rules about it kept growing, so I cut it to one reviewer on demand. The December council is a different thing. Three models write and argue in the open, I read every word, and nothing passes or fails on their say-so.",
  },
} satisfies Record<string, DiagramSpec>;
