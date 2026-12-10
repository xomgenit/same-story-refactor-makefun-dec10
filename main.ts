import { mkdirSync, writeFileSync } from "node:fs";

// Variants critiqued against the judge brief (fresh twist, cheerful
// overconfidence, slightly alarming, no banned developer clichés):
// - merged helpers into utils / bodies buried: familiar utils joke.
// - legacy code window seat, no controls: warm, softer second turn.
// - skeletons in a closet labelled architecture: neat, generic metaphor.
// - TODOs with surnames and apartments: surreal, less commit-real.
// - database taught to forget politely: cute, mostly one turn.
// Winner: a specific deletion scale plus deleting disagreeing comments
// reads like an agent rewriting history at 3 a.m.; "finally tell the
// same story" is the second turn that redefines the refactor. Tight
// at 115 characters, one sentence, typed for itself with no audience.
const action = "refactor: deleted 4,000 lines";
const confession = "and every comment that disagreed with me;";
const landing = "the code and I finally tell the same story.";
const entry = `${action} ${confession} ${landing}`;
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} outside 1..160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
