// Every word a visitor reads. Only facts that can be checked: the live site, the repo README, or the model card.
// Sources: srvstav GitHub READMEs, act-v2 MODEL.md, the vault briefs (2026-12-21).

export type Status = 'Live' | 'Demo' | 'Not public yet' | 'Inside Say';

export type Work = {
  id: string;
  name: string;
  line: string; // one sentence: what it is
  body: string[]; // plain facts, short sentences
  status: Status;
  note?: string; // the honest caveat, if any
  made: string; // what it is made with, verified
  year: string;
  url?: string;
  urlLabel?: string;
  repo?: string; // public repos only
  clip?: string; // /clips/<id>.mp4, recorded from the live site
  tint: string; // card colour, taken from the site itself
  ink: 'dark' | 'light'; // text colour on the card
  figure?: { value: string; label: string }; // for work with no screen to show
};

export const works: Work[] = [
  {
    id: 'say', name: 'Say', line: 'Control your browser by speaking.',
    body: ['A browser extension. Press a key, say what you want, and it happens: open, scroll, click, search.', 'Speech is turned into text on your own computer. The audio never leaves it.', 'It refuses to act inside login or payment forms, and shows each click before it happens.'],
    status: 'Not public yet', note: 'It works, but it is not in the Chrome Web Store yet.',
    made: 'TypeScript, Chrome extension (Manifest V3), Distil-Whisper on the device', year: '2026',
    url: 'https://clible.com', urlLabel: 'clible.com', clip: 'say', tint: '#5fd3ff', ink: 'dark',
  },
  {
    id: 'leafers', name: 'Leafers', line: 'Find places to explore, stay and eat around the world.',
    body: ['Start with a photograph. Explore the surrounding landscape, nearby cafés and places to stay.', 'Browse by continent or save a place for your next trip.'],
    status: 'Live', made: 'Web photography, maps and Cloudflare Workers', year: '2026',
    url: 'https://leafers.in/', urlLabel: 'leafers.in', clip: 'villa', tint: '#d1f2e4', ink: 'dark',
  },
  {
    id: 'duet', name: 'awe.land', line: 'A 3D world for two people who live apart.',
    body: ['Two people open the same link and walk the same world, in the browser, with nothing to install.', 'Five landscapes, five pieces of classical music, one sky. You hear each other, and the same music at the same moment.', 'The first view loads in about 3 seconds. It used to take 10.7.'],
    status: 'Live', made: 'JavaScript, WebGL, WebSockets', year: '2026',
    url: 'https://awe.land', urlLabel: 'awe.land', clip: 'duet', tint: '#fff3f8', ink: 'dark',
  },
  {
    id: 'eva', name: '100eva', line: 'Music recommendations that change after every song.',
    body: ['It asks several music recommenders at once and combines what they say.', 'After every play, love or skip, it re-ranks what comes next.', 'Your taste is kept in your browser. There is no account.'],
    status: 'Live', made: 'Python, JavaScript', year: '2026',
    url: 'https://100eva.com', urlLabel: '100eva.com', clip: 'eva', tint: '#a3201f', ink: 'light',
  },
  {
    id: 'logic', name: 'Logic', line: 'A science screensaver for a spare screen.',
    body: ['Eight live scenes: light bending around a black hole, a fluid shedding vortices, DNA drawn from its X-ray structure, and more.'],
    status: 'Live', made: 'JavaScript, WebGL 2', year: '2026',
    url: 'https://srvstav.github.io/logic/', urlLabel: 'Open Logic', repo: 'https://github.com/srvstav/logic', clip: 'logic', tint: '#08090d', ink: 'light',
  },
  {
    id: 'pramaan', name: 'Pramaan', line: 'A grade for housing townships on water, energy and waste.',
    body: ['Each figure comes from bills the township already pays, checked against its bank statement or two satellite images.', 'If two sources disagree by more than 8%, the worse number is used and the site is flagged.', 'A public website, plus an Android app for the committee that uploads the bills.'],
    status: 'Live', note: 'The townships in the demo are made up.',
    made: 'TypeScript, pdf.js, Tesseract.js, Capacitor for Android', year: '2026',
    url: 'https://srvstav.github.io/Pramaan/', urlLabel: 'Open the demo', repo: 'https://github.com/srvstav/Pramaan', clip: 'pramaan', tint: '#c9ee5e', ink: 'dark',
  },
  {
    id: 'scale', name: 'Engineering Scale', line: 'The largest machines people have built, by size.',
    body: ['112 real photographs, ordered by scale, from features on a chip to space telescopes.', 'Every photo shows its licence and who took it.'],
    status: 'Live', made: 'JavaScript, sharp for the images', year: '2026',
    url: '/engineering-scale/', urlLabel: 'Explore Engineering Scale', clip: 'scale', tint: '#5798D7', ink: 'dark',
  },
  {
    id: 'two', name: 'Earth', line: 'A photographic atlas of places.',
    body: ['Places on Earth, one photograph at a time, each with its credit.', 'This recording shows the private atlas that inspired Leafers.'],
    status: 'Demo', made: 'Python build, static pages, liquidGL', year: '2026',
    clip: 'two', tint: '#B9C255', ink: 'dark',
  },
  {
    id: 'sketch', name: 'sketch', line: 'Turns course notes into pictures you can study from.',
    body: ['Paste your notes. It finds the main ideas and draws a labelled picture for each.', 'A second check answers exam questions using only the picture. Below 80%, it draws again.', 'Then the labels go blank, and you fill them in.'],
    status: 'Live', made: 'JavaScript, Claude API, SVG', year: '2026',
    url: 'https://srvstav.github.io/sketch/', urlLabel: 'Open sketch', repo: 'https://github.com/srvstav/sketch', clip: 'sketch', tint: '#E6F1FA', ink: 'dark',
  },
  {
    id: 'radar', name: 'radar', line: 'What is new in AI, merged and ranked.',
    body: ['It reads lab blogs, papers and forums, merges the same story seen in many places, and ranks it by how useful it is today.'],
    status: 'Demo', note: 'The engine runs on my computer. The public page is a snapshot I refresh by hand.',
    made: 'Python engine, static page', year: '2026',
    url: 'https://srvstav.github.io/radar/', urlLabel: 'Open radar', repo: 'https://github.com/srvstav/radar', clip: 'radar', tint: '#f9a1f8', ink: 'dark',
  },
  {
    id: 'hush', name: 'hush', line: 'Encrypted chat where the server can’t read anything.',
    body: ['Two people share a secret phrase and talk. The relay server cannot read names, messages or files.', 'Messages can disappear after reading, or open at a set time.'],
    status: 'Live', note: 'It has not had a security audit.',
    made: 'JavaScript, WebSockets, Web Crypto', year: '2026',
    url: 'https://srvstav.github.io/hush/', urlLabel: 'Open hush', repo: 'https://github.com/srvstav/hush', clip: 'hush', tint: '#efd2d4', ink: 'dark',
  },
  {
    id: 'act', name: 'act', line: 'The small AI model inside Say.',
    body: ['When Say’s fixed list of commands does not understand you, act turns your words into one safe browser action.', 'It has 0.8 billion parameters and runs on a laptop with no internet.', 'On 251 test phrases it never saw in training, it gets 86.1% right, in 94 ms. An 8-billion-parameter model gets 74.5%.'],
    status: 'Inside Say', made: 'Qwen3.5-0.8B, fine-tuned and then trained on checked answers, with MLX on a Mac', year: '2026',
    tint: '#d9d2ee', ink: 'dark', figure: { value: '86.1%', label: 'right on 251 unseen commands, in 94 ms' },
  },
];

export type Now = { what: string; detail: string; where?: string; href?: string };

// What is being built right now. State only; no promises.
export const now: Now[] = [
  { what: 'Say, for everyone', detail: 'Getting it into the Chrome Web Store, so anyone can install it.', where: 'clible.com', href: 'https://clible.com' },
  { what: 'New places in awe.land', detail: 'A Moon Garden and shared moments. They run on my computer and are not live yet.', where: 'awe.land', href: 'https://awe.land' },
  { what: 'Leafers', detail: 'Connecting the places in the gallery with nearby stays and tables.', where: 'leafers.in', href: 'https://leafers.in' },
  { what: 'verify', detail: 'Small tools that check code by trying every case, and practice tasks for training AI agents.', where: 'GitHub', href: 'https://github.com/srvstav/verify' },
];

// Small things made to learn.
export const learning = [
  { name: 'A neural network in C', href: 'https://github.com/srvstav/deep-learning-c' },
  { name: 'A WebSocket server, by hand', href: 'https://github.com/srvstav/websockets' },
  { name: 'ML from first principles', href: 'https://github.com/srvstav/ml-systems-log' },
];

export const me = {
  name: 'Ayush Srivastav',
  intro: 'I build software for the web. Below is something I made, and most of it opens in your browser.',
  email: 'hello@ayushsrivastav.com',
  github: 'https://github.com/srvstav',
  x: 'https://x.com/srvstav',
  linkedin: 'https://www.linkedin.com/in/srvstav',
};
