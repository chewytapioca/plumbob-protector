// All Plumbob Protector content lives here so the components stay readable.

export const PAGES = [
  { id: 'home', nav: 'Home' },
  { id: 'basics', nav: 'New to mods' },
  { id: 'before', nav: 'Before you download' },
  { id: 'fix', nav: 'Troubleshooting' },
  { id: 'resources', nav: 'Resources' },
]

// NIST CSF function -> tag colours [background, text]
export const CSF_TAG = {
  Identify: ['#DCE6F5', '#2F4B7A'],
  Protect: ['#DCE8D2', '#2F6B4C'],
  Detect: ['#F5EDD3', '#6E5413'],
  Respond: ['#F6E3DA', '#9A3A28'],
  Recover: ['#EEE7F6', '#5E4594'],
}

/* ---------- home ---------- */

export const WHY_RISK = [
  {
    kao: '( ˶°ㅁ°)',
    title: 'Script Mods Run Code',
    body: 'Gameplay mods run as scripts on your computer, which can change your game or your files.',
  },
  {
    kao: '(・・？)',
    title: 'No Single Trusted Source',
    body: 'Files that come from creator sites, forums, and file-sharing links don’t have built-in safety checks.',
  },
  {
    kao: '(⊙_⊙)',
    title: 'Hard to Verify',
    body: 'A mod that was stolen and maliciously reuploaded can look identical to the original.',
  },
]

export const CSF_CARDS = [
  { csf: 'Identify', front: 'Know what you have', back: 'Track your mods and their creators to keep your Mods folder organized.' },
  { csf: 'Protect', front: 'Prevent problems', back: 'Keep malicious files out of your game by taking protective steps before you download.' },
  { csf: 'Detect', front: 'Spot trouble', back: 'Notice warning signs early on, like odd file types or fishy antivirus alerts.' },
  { csf: 'Respond', front: 'Act fast', back: 'Find the cause: delete and report malicious files, or update or remove outdated mods.' },
  { csf: 'Recover', front: 'Get back to playing', back: 'Restore your saves and Mods folder so that you can return to playing safely.' },
]

/* ---------- new to mods ---------- */

export const INSTALL_STEPS = [
  {
    title: 'Download it',
    body: () => 'Get the file from the creator’s own page. Avoid big flashing "Download" buttons, which are often ads.',
  },
  {
    title: 'Unzip it',
    body: (os) =>
      os === 'win'
        ? 'Right-click the .zip file and choose Extract All. For a .rar file, use a free trusted tool.'
        : 'Double-click the .zip file to unzip it. For a .rar file, use a free trusted tool.',
  },
  {
    title: 'Look inside',
    body: () =>
      'You should only see .package files (or .ts4script for gameplay mods). If there’s something else, refer to the cheat sheet below.',
  },
  {
    title: 'Move it to Mods',
    body: () => 'Drag the files (or the creator’s folder) into your Mods folder:',
    path: true,
  },
  {
    title: 'Turn mods on',
    body: () =>
      'In the game, open Game Options, then click Other. Click "Enable Custom Content and Mods," and "Script Mods Allowed" if you use script mods. Then, restart your game.',
  },
]

export const MODS_PATH = {
  win: 'Documents\\Electronic Arts\\The Sims 4\\Mods',
  mac: 'Documents/Electronic Arts/The Sims 4/Mods',
}

export const FILE_RULES = [
  { ext: '.package files:', body: 'Can sit up to 5 folders deep inside the Mods folder' },
  { ext: '.ts4script files:', body: 'Sit directly in Mods or up to one folder deep, otherwise the game won’t load them' },
  { ext: '.zip and .rar files:', body: 'The game cannot read these; unzip it first, then move its contents' },
]

// tone: safe | caution | danger
export const FILE_TYPES = [
  {
    ext: '.package',
    kao: '(◕‿◕)',
    tone: 'safe',
    verdict: 'Normal',
    front: 'This is what most CC should look like (build/buy, create a sim (CAS), etc.)',
    back: [
      'Hair, clothes, furniture, build/buy, poses, etc.',
      'Can’t carry viruses on its own, making it low-risk',
      'May break your game if outdated, conflicting, or corrupted',
    ],
  },
  {
    ext: '.ts4script',
    kao: '(・_・;)',
    tone: 'caution',
    verdict: 'Be careful',
    front: 'Script mods run code, so only install them from a creator you trust.',
    back: [
      <>Runs code on your device, which is normal for <b>gameplay</b> mods</>,
      <>Stop and verify if you find CAS or Build/Buy <b>script</b> mods</>,
      'Check script files after each update for broken mods',
    ],
  },
  {
    ext: '.zip / .rar',
    kao: '(・_・;)',
    tone: 'caution',
    verdict: 'Be careful',
    front: 'Unzip it first, then check what’s inside before putting it in Mods.',
    back: [
      'The game can’t read these, so unzip first',
      'Look inside for .package files (.ts4script for gameplay mods)',
      'If you find an .exe, .bat, or "installer", delete the entire thing.',
    ],
  },
  {
    ext: '.exe .bat',
    kao: '(╥﹏╥)',
    tone: 'danger',
    verdict: 'Red flag',
    front: <>Mods/CC should <b>never</b> come as these programs. Do not open them.</>,
    back: [
      'Mods never require a program. Do NOT open these.',
      'They can steal logins, saved credit cards, and files.',
      'If you downloaded but never ran it, safely delete it.',
    ],
  },
]

/* ---------- before you download ---------- */

export const CHECKLIST = [
  { text: 'Keep a list of your script mods and who made them.', csf: 'Identify' },
  { text: 'Sort Mods by creator or type, and keep a separate test folder for new downloads.', csf: 'Identify' },
  { text: 'Back up your saves and Mods folder before every game update.', csf: 'Protect' },
  { text: 'Download from the creator’s official page, not reuploads or link shorteners.', csf: 'Protect' },
  { text: 'Use an ad-blocker so fake Download buttons can’t trick you.', csf: 'Protect' },
  { text: 'Install ModGuard to stop script mods from doing unexpected things.', csf: 'Protect' },
  { text: 'Scan downloads with your antivirus before opening them.', csf: 'Detect' },
  { text: 'Check the files: only .package and .ts4script are normal.', csf: 'Detect' },
]

// rate: fill in from the coding sheet, e.g. '12%'. null shows "TBD".
export const SOURCES = [
  { name: 'Creator’s own page (Tumblr, Patreon)', said: 'Trusted when the creator has a long history', rate: null, tip: 'Get it from the original page, not a reupload' },
  { name: 'CurseForge', said: 'Uploads are reviewed before posting', rate: null, tip: 'Still check the file types' },
  { name: 'The Sims Resource', said: 'Well known, lots of ads', rate: null, tip: 'Use an ad-blocker and ignore fake buttons' },
  { name: 'Mod The Sims', said: 'Great archive, less moderation now', rate: null, tip: 'Check the upload date and comments' },
  { name: 'Reuploads and link shorteners', said: '"Don’t use sketchy websites like SimsDom or Linkvertise"', rate: null, tip: 'Skip these entirely' },
]

/* ---------- troubleshooting ---------- */

export const PATHS = {
  bad: {
    kao: '(;ŏ﹏ŏ)',
    label: 'I downloaded something bad',
    blurb: 'A suspicious file, a weird installer, an antivirus alert',
    short: 'Something bad',
    steps: [
      { text: 'Don’t open it again. Delete the file and the original download.', csf: 'Respond' },
      { text: 'Run a full antivirus scan (Windows Security or Malwarebytes).', csf: 'Detect' },
      { text: 'If you ran an .exe or .bat, change your passwords from a different device.', csf: 'Respond' },
      { text: 'Warn others in the subreddit or Discord where you found it.', csf: 'Respond' },
      { text: 'Restore your saves from a backup if anything was damaged.', csf: 'Recover' },
    ],
  },
  broken: {
    kao: '(×_×)',
    label: 'My game is broken',
    blurb: 'Crashes, errors, or a save that won’t load',
    short: 'Broken game',
    steps: [
      { text: 'Did the game just update? Play offline and wait for creators to update their mods.', csf: 'Detect' },
      { text: 'Check community broken-mod lists (Scarlet’s Realm, Luthienrising) for known problems.', csf: 'Detect' },
      { text: 'Use the 50/50 method: move half your Mods folder out, test, and repeat until you find it.', csf: 'Respond' },
      { text: 'Read your Last Exception (LE) file to spot the mod causing errors.', csf: 'Detect' },
      { text: 'Restore your save from your last backup.', csf: 'Recover' },
    ],
  },
}

/* ---------- resources ---------- */

export const RESOURCES = [
  {
    kao: 'φ(．．)',
    name: 'ModGuard',
    body: 'Blocks script mods from doing things you didn’t expect, like contacting outside servers.',
    href: 'https://www.patreon.com/TwistedMexi/posts/modguard-mod-v1-98126153',
  },
  {
    kao: '(⌐■_■)',
    name: 'Scarlet’s Realm',
    body: 'Lists of broken and updated mods, plus malware alerts.',
    href: 'https://scarletsrealm.com/',
  },
  {
    kao: '(っ´▽`)っ',
    name: 'Luthienrising’s posts',
    body: 'Patch-day tracking of which mods broke and which are fixed.',
    href: 'https://www.patreon.com/cw/luthienrising',
  },
  {
    kao: '(๑•̀ㅂ•́)و✧',
    name: 'Sims Discord servers',
    body: 'Helpers can read your exact error and walk you through it.',
    href: null,
  },
]

export const FOR_CREATORS = [
  'Use file hosts that you’ve checked yourself and skip ad links/link shorteners.',
  'Add preview images and clearly explain what is in each download.',
  'Warn players about known conflicts or issues.',
  'Turn on two-factor authentication for Patreon, CurseForge, and your email.',
  'Post a short note when you push an update so that players know that it’s you.',
]
