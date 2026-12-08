// Everything a visitor reads lives here. Edit freely — no layout code below this line depends on wording.

export type Orbit = 0 | 1 | 2; // 0 = building now, 1 = live, 2 = live experiments
export type Project = { id: string; name: string; line: string; body: string; status: string; orbit: Orbit; href?: string };

// Only true numbers. Sources: the vault briefs and model cards (act v2 MODEL.md, duet log, hush tests).
export const projects: Project[] = [
  { id: 'say', name: 'Say', line: 'Talk to your browser.', body: 'Press a key, say what you want, and it happens in under a second. Your voice never leaves your computer.', status: 'Live on clible.com', orbit: 0, href: 'https://clible.com' },
  { id: 'act', name: 'act', line: 'The small model inside Say.', body: '0.8 billion parameters, running on a laptop with no internet. 86.1% right on 251 held-out commands, against 74.5% for a model ten times its size. Answers in 94 ms.', status: 'Powers Say', orbit: 0 },
  { id: 'eva', name: '100eva', line: 'The songs you will love next.', body: 'Fuses what many big recommenders say, then re-thinks after every skip, love and jump. Your taste is learned in the browser, with no account.', status: 'Live', orbit: 0, href: 'https://100eva.com' },
  { id: 'duet', name: 'awe.land', line: 'A world for two people apart.', body: 'One link opens a 3D world two people share, in the browser, with no install. You hear each other and the same music at the same moment. First view cut from 10.7 s to about 3 s on a 15 Mbps line.', status: 'Live', orbit: 1, href: 'https://awe.land' },
  { id: 'pramaan', name: 'Pramaan', line: 'A grade for every township.', body: 'Grades housing townships each quarter on water, energy, waste and green cover, from bills checked against bank statements and satellite images. Demo data is invented.', status: 'Live demo', orbit: 1, href: 'https://srvstav.github.io/Pramaan/' },
  { id: 'leafers', name: 'leafers.in', line: 'The greatest things people built.', body: '112 real photographs of machines and structures, ordered by scale from 10⁻¹⁰ m to 10²⁶ m, each with its licence.', status: 'Live', orbit: 1, href: 'https://leafers.in' },
  { id: 'sketch', name: 'sketch', line: 'Study with pictures.', body: 'Paste your course notes and get labelled pictures of the main ideas, then practise filling in the labels.', status: 'Live', orbit: 1, href: 'https://srvstav.github.io/sketch/' },
  { id: 'radar', name: 'radar', line: 'What is new in AI, ranked.', body: 'Reads the labs, papers and forums, merges the same story seen in many places, and ranks it by how useful it is today.', status: 'Live demo', orbit: 2, href: 'https://srvstav.github.io/radar/' },
  { id: 'hush', name: 'hush', line: 'Chat where the server is the enemy.', body: 'End-to-end encrypted rooms opened by a passphrase. The relay cannot read names, words or files. 24 tests, including a real relay with three clients.', status: 'Live demo', orbit: 2, href: 'https://srvstav.github.io/hush/' },
  { id: 'logic', name: 'Logic', line: 'Science as a screensaver.', body: 'Eight live scientific models on a spare screen: light bent by a black hole, a fluid shedding vortices, DNA from its X-ray structure.', status: 'Live', orbit: 2, href: 'https://srvstav.github.io/logic/' },
];

export const principles = [
  { title: 'Fast beats clever.', body: 'Most requests are simple. Answer those at once. Save the clever part for when it is needed.' },
  { title: 'Show the value first.', body: 'Let people see what they get before asking for anything.' },
  { title: 'Keep it on the device.', body: 'If data does not need to leave your computer, it does not.' },
  { title: 'One thing, done well.', body: 'Small tools, finished properly.' },
];

// TODO(debt): hello@ has no MX record yet; the owner must turn on Cloudflare Email Routing for it.
export const contact = { email: 'hello@ayushsrivastav.com', github: 'https://github.com/srvstav', back: '/back' };

/** Intro beats. Captions are short facts; the dots draw the thing. */
export const beats = [
  { shape: 'huddle', caption: '' },
  { shape: 'webb', caption: 'James Webb Space Telescope — 18 gold mirrors, 1.5 million km from Earth' },
  { shape: 'voyager', caption: 'Voyager 1 — launched 1977, still sending data home' },
  { shape: 'chip', caption: 'The microchip — billions of switches on a fingernail' },
  { shape: 'people', caption: '' },
  { shape: 'name', caption: '' },
] as const;
export type Beat = (typeof beats)[number]['shape'];

/** The hero reel. Each caption is one plain fact. `rate` = speed of the shape's own motion; `spin`: how it turns. */
export const marvels = [
  { id: 'v12', name: 'Ferrari 12Cilindri', line: 'A 6.5-litre V12 with no turbo. It revs to 9,500 rpm.', rate: 13, spin: 'turn', ms: 4600 },
  { id: 'starship', name: 'Starship', line: 'The largest rocket ever flown. Its booster flies home and the tower catches it.', rate: 4, spin: 'sway', ms: 6200 },
  { id: 'exosphere', name: 'The exosphere', line: 'Where the air runs out and space begins, hundreds of kilometres up.', rate: .8, spin: 'still', ms: 4600 },
  { id: 'alma', name: 'ALMA, Chile', line: '66 antennas, 5,000 m up in the Atacama, working as one telescope.', rate: 1, spin: 'sway', ms: 4800 },
  { id: 'halley', name: 'Halley VI, Antarctica', line: 'A research station on legs and skis, so it can move when the ice does.', rate: 1.1, spin: 'sway', ms: 4800 },
  { id: 'sphere', name: 'Sphere, Las Vegas', line: 'Its outside is one screen, called the Exosphere: about 1.2 million LED pucks.', rate: 1, spin: 'look', ms: 4800 },
  { id: 'opera', name: 'Sydney Opera House', line: 'Every shell was cut from the same sphere. It took 14 years to build.', rate: 1.4, spin: 'sway', ms: 4800 },
  { id: 'drones', name: 'Drone shows, China', line: 'Thousands of drones flying as one picture in the night sky.', rate: 2.6, spin: 'sway', ms: 5000 },
] as const;
export type Marvel = (typeof marvels)[number];
