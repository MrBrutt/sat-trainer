// The last days before the exam (5 December 2026): of the words not started yet, only these 200 come
// as new cards; the other ~1200 wait (they are not deleted). Picked 2026-11-30 from the student's
// progress file, for the words most likely to matter on the test day:
// - choices of the "Words in Context" questions in the student's bank (College Board's own words),
//   without the easy ones (remember, powerful, routine…);
// - transitions and the academic words of the reading questions' answer choices;
// - academic words that recur across several passages.
// Left out: topic words (fossil, ridge, nest…), easy words, most words met in one passage only, and
// words of a family already learned (overlooked: overlook is started).
// Words already started, known or added by hand stay whatever this list says.
// After the exam: export null instead of the set, and every word comes back.
export const EXAM_WORDS = new Set([
  // Words in Context: answers and wrong choices
  "mitigate", "variable", "prevail", "prioritize", "discourage", "novel", "outspoken", "contentious", "disparate",
  "arduous", "intersect", "inexplicable", "foster", "prescribed", "immature", "ambiguous",
  "complementary", "prudent", "ubiquitous", "restrained", "depleted", "proficient", "proclaims",
  "deceptive", "interchangeable", "protracted", "defunct", "unbiased", "inventive", "contrived", "circumvent",
  "superseded", "homogeneous", "abrasive", "succumb", "curtailed", "inconclusive", "disseminate", "veritable",
  "catalysts of", "proxies for", "supplemental to", "mediated by", "deterrents to",
  "paradigm", "conjectures", "evasion", "synopsis", "inertia", "propensity", "unpretentious", "diverge",
  "presuppose", "dogmatic", "surmised", "desultory", "spurious", "notional", "repudiates",
  "foretells", "recants", "unworkable", "haphazard", "stymie", "disparage", "outstrip", "succinctly",
  "dispassionately", "disingenuously", "surreptitiously", "obviated", "arcane", "extraneous", "interjected",
  "mystifying", "appraising", "engendering", "supposition", "subsumed in", "transposed with", "decoupled from",
  "insensible to", "scrutinized by", "summations",
  "inducement", "appeasement",
  // transitions and words that steer an answer
  "nevertheless", "moreover", "likewise", "furthermore", "consequently", "subsequently", "accordingly",
  "admittedly", "undoubtedly", "namely", "contrary", "converse", "seemingly", "solely", "explicitly", "chiefly",
  // answer choices of the reading questions
  "enhance", "advocate", "induce", "incorporate", "anticipate", "correspond", "strive", "designate", "deviate",
  "reconcile", "alleviate", "abolish", "enact", "delve", "accrue", "persevere",
  "deliberate", "evident", "subtle", "vague", "prevalent", "lofty", "consequential", "viable", "cohesive",
  "intangible", "indistinct", "uncharacteristic", "ephemeral", "transitory",
  "preeminent", "assumption", "threshold", "distinction", "entity", "prospect", "magnitude", "aggregate",
  "prejudice", "novelty", "onset", "discontent", "disparity", "drawback", "subsistence", "ascendancy",
  "preoccupation", "scrupulously",
  // academic words of several passages
  "distinguish", "flourish", "cite", "restrict", "defy", "confer", "emit", "presume", "coincide", "susceptible",
  "retain", "underlying", "assess", "impose", "sustain", "neglect", "exaggerate", "akin", "suppress", "intricate",
  "resilient", "divert", "articulate", "pivotal", "conspicuous", "disproportionate", "evoke", "elicit",
  "exacerbated", "insight", "posit", "counterintuitive", "reductive", "singular", "instrumental",
  // academic words of one passage that questions turn on
  "undercut", "ascertain", "preclude", "untenable", "intermittent", "impede", "transient", "entail", "purported",
  "ostensibly", "obsolete", "staunch", "allocate", "distort", "embody",
]);
