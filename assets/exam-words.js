// The last days before the exam (5 December 2026): of the words not started yet, only these 185 come
// as new cards; the other ~1200 wait (they are not deleted). Picked 2026-11-30 from the student's
// progress file, for the words most likely to matter on the test day:
// - choices of the "Words in Context" questions in the student's bank (College Board's own words),
//   without the easy ones (remember, powerful, routine…);
// - transitions and the academic words of the reading questions' answer choices;
// - academic words that recur across several passages.
// Left out: topic words (fossil, ridge, nest…), easy words, most words met in one passage only, and
// words of a family already learned (overlooked: overlook is started).
// Words already started, known or added by hand stay whatever this list says.
// 2026-12-01: one word per family. Out went words the student already learns in another form
// (advocate: advocacy is started; ambiguous, cohesive, contentious, impede, notional, ubiquitous;
// consequential and consequently: consequence is known) and the second of a pair on the lists
// (coincide: coincidence is the student's; disparity, distinction, inducement, novelty, transitory).
// After the exam: export null instead of the set (and an empty EXAM_PICKS), and every word comes back;
// the reviews held below come back with it.
export const EXAM_WORDS = new Set([
  // Words in Context: answers and wrong choices
  "mitigate", "variable", "prevail", "prioritize", "discourage", "novel", "outspoken", "disparate",
  "arduous", "intersect", "inexplicable", "foster", "prescribed", "immature",
  "complementary", "prudent", "restrained", "depleted", "proficient", "proclaims",
  "deceptive", "interchangeable", "protracted", "defunct", "unbiased", "inventive", "contrived", "circumvent",
  "superseded", "homogeneous", "abrasive", "succumb", "curtailed", "inconclusive", "disseminate", "veritable",
  "catalysts of", "proxies for", "supplemental to", "mediated by", "deterrents to",
  "paradigm", "conjectures", "evasion", "synopsis", "inertia", "propensity", "unpretentious", "diverge",
  "presuppose", "dogmatic", "surmised", "desultory", "spurious", "repudiates",
  "foretells", "recants", "unworkable", "haphazard", "stymie", "disparage", "outstrip", "succinctly",
  "dispassionately", "disingenuously", "surreptitiously", "obviated", "arcane", "extraneous", "interjected",
  "mystifying", "appraising", "engendering", "supposition", "subsumed in", "transposed with", "decoupled from",
  "insensible to", "scrutinized by", "summations",
  "appeasement",
  // transitions and words that steer an answer
  "nevertheless", "moreover", "likewise", "furthermore", "subsequently", "accordingly",
  "admittedly", "undoubtedly", "namely", "contrary", "converse", "seemingly", "solely", "explicitly", "chiefly",
  // answer choices of the reading questions
  "enhance", "induce", "incorporate", "anticipate", "correspond", "strive", "designate", "deviate",
  "reconcile", "alleviate", "abolish", "enact", "delve", "accrue", "persevere",
  "deliberate", "evident", "subtle", "vague", "prevalent", "lofty", "viable",
  "intangible", "indistinct", "uncharacteristic", "ephemeral",
  "preeminent", "assumption", "threshold", "entity", "prospect", "magnitude", "aggregate",
  "prejudice", "onset", "discontent", "drawback", "subsistence", "ascendancy",
  "preoccupation", "scrupulously",
  // academic words of several passages
  "distinguish", "flourish", "cite", "restrict", "defy", "confer", "emit", "presume", "susceptible",
  "retain", "underlying", "assess", "impose", "sustain", "neglect", "exaggerate", "akin", "suppress", "intricate",
  "resilient", "divert", "articulate", "pivotal", "conspicuous", "disproportionate", "evoke", "elicit",
  "exacerbated", "insight", "posit", "counterintuitive", "reductive", "singular", "instrumental",
  // academic words of one passage that questions turn on
  "undercut", "ascertain", "preclude", "untenable", "intermittent", "transient", "entail", "purported",
  "ostensibly", "obsolete", "staunch", "allocate", "distort", "embody",
]);

// The student's own list (2026-11-30): words they want for the test day, most of them in no question
// of the bank. Each comes as a card of its own, meaning and example from defs.txt, and they come first
// among the new words, in this order. Left out of the student's 46: those on the list above already
// (exacerbate, preclude, impede, surreptitiously, stymie, novel) and those being learned (corroborate,
// sanguine, qualify, concede, evince as evinced, profusion as "profusion of",
// reserved: the card of reserve has that sense). Some are wanted in their
// second sense (check, arrest, sound, temper…): defs.txt puts that sense first.
export const EXAM_PICKS = [
  "redress", "epitomize", "cohort", "permeate", "impervious", "juxtapose", "amalgamate", "consternation",
  "wonderment", "adherence", "in hindsight", "coincidence", "circulate", "perfunctory", "proclivity", "mutable",
  "check", "arrest", "sound", "entertain", "betray", "temper", "champion", "compromise",
  // math
  "slant height", "odd / even", "consecutive", "integer", "inscribed", "circumference", "vertex", "intercept",
  "reciprocal",
];

// Reviews that wait until after the exam (2026-12-01), so the last days go to the words that matter.
// Every word learned already (three weeks or more between reviews), own words too, waits unless it is
// on the lists above; and these topic words being learned: names of things in one passage, not words a question
// asks about. Picked by hand from the student's 74 words being learned off the lists; the other 49
// (discern, inhibit, rigorous, bulk, dwarf…) keep their reviews. Progress is kept: after the exam the
// reviews come back on their dates.
export const EXAM_HOLD = new Set([
  "animator", "antennae", "archaeological", "bower", "conjugation", "crust", "deforestation", "ecotype", "fossil",
  "insect", "linguist", "mantle", "neural-network", "pellicle", "pharaoh", "plume", "receptor",
  "resource-intensive", "risk-disclosure", "rotational", "self-governance", "sermon", "subduction",
  "subduction-like", "synchronized",
]);
