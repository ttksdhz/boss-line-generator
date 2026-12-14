// boss-line-generator: a seeded generator of one-line "things you'd say to
// your boss if there were no consequences" lines.
//
// Every line names one exact boss moment (a 2am ping, a mis-sent file, a
// meeting that could have been an email) and lands the joke in a single
// sentence. Output is always one line, 1-200 characters.
//
// Deterministic: the same seed always produces the same line, via mulberry32.

export const MAX_CHARS = 200;

// Fixed seed whose line is the entry submitted to the bounty.
// Verified: generateLine(7) yields the 138-character Netflix-watchlist line.
export const ENTRY_SEED = 7;

// Openers: how the confession starts.
const OPENERS = [
  'Just realized ',
  'So it turns out ',
  'Quick update: ',
  'Funny story: ',
  'Heads up: ',
];

// Mishaps: what was sent / done, and what it actually was. Each entry is
// [the thing named, what it really is, the punchline closer].
const MISHAPS = [
  [
    'the "weekly report" I sent to the client',
    'a PDF of my Netflix watchlist',
    'Hope they like true crime documentaries.',
  ],
  [
    'the "final_v7_REAL" deck I shared in the all-hands',
    'my grocery list with the typos left in',
    'At least the Q3 numbers now include oat milk.',
  ],
  [
    'the promotion case I built for myself',
    'a slideshow of your nephew\u2019s internship photos',
    'He does great work. I checked. Twice.',
  ],
  [
    'the 2am reply I sent to the whole team',
    'a voice note I meant for my group chat',
    'Please pretend the yawn at the end was a sign-off.',
  ],
  [
    'the "quick sync" invite I accepted',
    'a calendar hold for my dentist',
    'I will be bringing Novocaine energy either way.',
  ],
  [
    'the idea I pitched in the meeting',
    'the one you presented back to me last week',
    'Glad we agree it was brilliant the second time.',
  ],
  [
    'the status update I just posted',
    'a draft I wrote in my sleep at 3am',
    'The typos are load-bearing. Do not fix them.',
  ],
  [
    'the spreadsheet I sent to finance',
    'my fantasy football rankings',
    'Our Q4 defense is looking strong, though.',
  ],
];

// mulberry32: a small, fast, seedable PRNG with a uniform [0, 1) output.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

// Build one line from a seed. The opener and the mishap are drawn from the
// seeded stream, so the same seed always yields the same line.
export function generateLine(seed) {
  const rng = mulberry32(seed);
  const opener = pick(rng, OPENERS);
  const [named, actual, closer] = pick(rng, MISHAPS);
  // One template keeps every combination grammatical:
  // "<opener><named> is actually <actual>. <closer>"
  const line = `${opener}${named} is actually ${actual}. ${closer}`;
  if (line.length > MAX_CHARS || line.includes('\n')) {
    throw new Error(`generated line violates the 1-${MAX_CHARS} char one-line limit`);
  }
  return line;
}

// Print a batch of candidate lines (seeds 1..n) for eyeballing.
export function batch(count = 8) {
  const out = [];
  for (let seed = 1; seed <= count; seed++) {
    out.push({ seed, line: generateLine(seed) });
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes('--batch')) {
    const n = Number(args[args.indexOf('--batch') + 1] || 8);
    for (const { seed, line } of batch(Number.isFinite(n) ? n : 8)) {
      console.log(`[seed ${seed}] (${line.length} chars) ${line}`);
    }
  } else if (args.includes('--seed')) {
    const seed = Number(args[args.indexOf('--seed') + 1]);
    console.log(generateLine(seed));
  } else {
    console.log(generateLine(ENTRY_SEED));
  }
}
