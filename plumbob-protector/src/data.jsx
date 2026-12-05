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

// Source links we have for posts in the coding sheet.
const SRC_URL = {
  hacked: 'https://www.reddit.com/r/sims4cc/comments/1k5mnmj/',
  mtsCompromised: 'https://www.reddit.com/r/Sims4/comments/1ri85o4/warning_that_modthesims_has_multiple_compromised/',
  pleaseDont: 'https://www.reddit.com/r/thesims/comments/1am4gpv/',
  moddingSafely: 'https://www.reddit.com/r/sims4cc/comments/1gpwmdv/',
  configs: 'https://www.reddit.com/r/sims4cc/comments/1v9q6re/',
  offline: 'https://www.reddit.com/r/sims4cc/comments/1xick7u/',
}

// Each step is a flip card. Front: title + summary. Back: details, each with an
// optional quote (q) and source (src, url).
export const PATHS = {
  bad: {
    kao: '(;ŏ﹏ŏ)',
    label: 'I downloaded something bad',
    blurb: 'A suspicious file, a weird installer, an antivirus alert',
    short: 'Something bad',
    steps: [
      {
        title: 'Stop, and don’t open it again',
        csf: 'Respond',
        front: 'Downloading alone usually isn’t the infection; running it is. Close the game, and don’t launch it to “test” whether the mod is bad.',
        back: [
          {
            q: 'If you’re worried about something you’ve downloaded but haven’t put into the game/run the game with yet, you’re still safe! Just delete it.',
            src: 'r/sims4cc, “does anyone have a list of the cc creators that were hacked??”, 4/23/2025',
            url: SRC_URL.hacked,
          },
        ],
      },
      {
        title: 'Delete it and scan',
        csf: 'Detect',
        front: 'Delete the file, then scan both the file itself and your whole computer.',
        back: [
          {
            p: 'The community gives the same two instructions every time:',
            q: 'DELETE IT immediately, and RUN A VIRUS SCAN on your computer.',
            src: 'r/sims4cc, “Warning: Malicious mod on curseforge”, 2/7/2024; repeated in “Another mod warning”, 2/8/2024',
          },
          {
            p: 'People use VirusTotal to check a single file, and Windows Security or Malwarebytes for the computer.',
            src: 'r/sims4cc, “What does cab mean for cc in virus scan?”, 9/1/2026; r/sims4cc, “What virus protection do you use to download your mods and cc?”, 8/31/2024',
          },
          {
            p: 'A clean scan lowers the odds, but it doesn’t clear the file. One commenter got an all-clear and still said:',
            q: 'i don’t trust it',
            src: 'r/sims4cc, “CC confusion on why theres configs”, 7/29/2026',
            url: SRC_URL.configs,
          },
        ],
      },
      {
        title: 'Change your passwords from a device you trust',
        csf: 'Respond',
        front: 'People skip this step, but it matters most. If you change a password on an infected computer, the malware can steal the new one too.',
        back: [
          {
            q: 'DELETE THEM, RUN A VIRUS SCAN, and CHANGE YOUR PASSWORDS ... you may need to wipe your OS and change your passwords from a different, uninfected device.',
            src: 'r/Sims4, “Warning that ModTheSims has multiple compromised accounts”, 3/1/2026',
            url: SRC_URL.mtsCompromised,
          },
          {
            p: 'Why this isn’t an overreaction: a reverse-engineering comment with 383 upvotes found that the Akira stealer took browser logins, cookies, saved cards, Steam and Telegram account info, crypto addresses copied to the clipboard, and screenshots, then set itself to run when Windows starts. The advice was to turn the computer off and reinstall Windows.',
            src: 'r/thesims, “PLEASE DO NOT DOWNLOAD MODS OR CC FROM CURSEFORGE, TSR, OR MODTHESIMS FOR THE TIME BEING”, 2/8/2024',
            url: SRC_URL.pleaseDont,
          },
        ],
      },
      {
        title: 'Report it',
        csf: 'Respond',
        front: 'Reporting gets bad downloads taken down sooner for everyone else. Tell the creator, then post where the community shares alerts.',
        back: [
          {
            p: 'ModGuard reports for you. It:',
            q: 'shares the mod name with our team so compromised modder accounts can be notified as soon as possible ... minimizing the time compromised downloads remain available.',
            src: 'r/sims4cc, “Modding Safely / Malware / Modguard”, 11/12/2024',
            url: SRC_URL.moddingSafely,
          },
          {
            p: 'Tell the creator. Bad uploads usually came from hacked accounts, not from creators going bad.',
          },
          {
            p: 'Post an alert in the Sims After Dark Discord or on Scarlet’s Realm.',
            src: 'r/sims4cc, 1/27/2025; r/ModTheSims4, “Mods in the sims”, 4/12/2026',
          },
        ],
      },
      {
        title: 'Rebuild carefully',
        csf: 'Recover',
        front: 'You may have to rebuild your Mods folder from scratch. With a list of what you installed, that takes an afternoon instead of a month.',
        back: [
          {
            p: 'People often rebuild their Mods folder from scratch after a scare.',
            src: 'r/sims4cc, “having to rebuild mod foldier after virus/malware”, 7/1/2026',
          },
          { p: 'Put each file back through the pre-download checklist as you go.' },
          { p: 'From now on, keep a list of what you install and where it came from.' },
        ],
      },
    ],
  },
  broken: {
    kao: '(×_×)',
    label: 'My game is broken',
    blurb: 'Crashes, errors, or a save that won’t load',
    short: 'Broken game',
    steps: [
      {
        title: 'Rule out the easy ones',
        csf: 'Identify',
        front: 'Clear the cache, repair the game in the EA app, and check that mods are still turned on. If the game just updated, skip to step 5.',
        back: [
          {
            p: 'These come first because they’re quick. One poster had already tried',
            q: 'waiting, repairing sims, clearing cache, Alt f4',
            src: 'r/ModTheSims4, “My sims is broken and i CANNOT figure out the cause”, 8/29/2026',
          },
          { p: 'If the game just updated, go to step 5 before you troubleshoot anything else.' },
        ],
      },
      {
        title: 'Pull script mods first',
        csf: 'Detect',
        front: 'Script mods break more often than .package files, and they’re the first to break after a game update.',
        back: [
          {
            q: 'it seems their color slider mod is breaking my game by making the event pop-up window unable to close.',
            src: 'r/ModTheSims4, “Color Sliders mod breaking game”, 5/14/2026',
          },
          {
            p: 'Check where they are, too. A script mod more than one folder deep won’t load, and people mistake that for a broken mod.',
            src: 'r/ModTheSims4, “Best method to manage and organise mods?”, 10/30/2026',
          },
        ],
      },
      {
        title: 'The 50/50 method',
        csf: 'Detect',
        front: 'Take half your Mods folder out and start the game. Split whichever half still has the problem, and repeat until one file is left.',
        back: [
          {
            p: 'It’s the most common advice, and people try it on their own:',
            q: 'the method of taking out half my mods and seeing what the issue is.',
            src: 'r/ModTheSims4, “How do I fix this issue?”, 10/20/2026',
          },
          {
            p: 'It’s slow, and an organized folder makes it much easier:',
            q: 'Then, you have to do the dreaded 50/50 method, which is efficient but obviously, it takes a lot of time. That’s why it’s pertinent to have an organized folder, either by creator names and/or category.',
            src: 'Survey response, r/Sims4, 11/16/2026',
          },
          {
            p: 'With new downloads, add them in small batches instead of all at once, like eyebrows first, then hair.',
            src: 'r/ModTheSims4, “Sims 4 CC suddenly showing ‘corrupted file’ after update”, 4/19/2026',
          },
        ],
      },
      {
        title: 'Read the Last Exception',
        csf: 'Detect',
        front: 'A Last Exception (LE) is an error log the game writes when a mod fails, and it often names the mod. When it works, it’s faster than 50/50.',
        back: [
          {
            p: 'Better Exceptions by TwistedMexi reads LEs for you. Sims 4 Studio lets you look inside a package.',
            src: 'r/sims4cc, “Find broken mods”, 11/10/2024; r/ModTheSims4, 9/11/2026',
          },
          {
            p: 'It doesn’t always work. One poster had Better Exceptions and still couldn’t find the problem among 8,000 files.',
            src: 'r/sims4cc, “Find broken mods”, 11/10/2024',
          },
          {
            q: 'Most annoying is dealing with last exception errors, trying to identify what CC is broken.',
            src: 'Survey response, r/ModTheSims4, 11/19/2026',
          },
        ],
      },
      {
        title: 'After an update, wait',
        csf: 'Recover',
        front: 'Many problems fix themselves once creators update their mods, so waiting really does fix things. Check the broken-mod lists instead of guessing.',
        back: [
          {
            q: 'I usually wait a month or so before updating.',
            src: 'r/ModTheSims4, “Is that malware stuff still going on?”, 4/13/2026',
          },
          {
            p: 'Waiting, or playing offline, after an update is common advice, including in the beginners’ guide post.',
            src: 'r/sims4cc, “Modding the Sims: A Guide for Beginners!”, 2/16/2026',
          },
          {
            p: 'Check the EA forums broken and updated mods thread and Scarlet’s Realm. A mod marked “Cleared” is only not crashing.',
            src: 'r/ModTheSims4, 10/30/2026; r/ModTheSims4, “Mods in the sims”, 4/12/2026',
          },
          {
            p: 'Check whether the creator still updates the mod. A mod can keep “working” long after its creator stopped updating it.',
            src: 'r/sims4cc, “is sacrificial mods safe?”, 1/31/2024',
          },
        ],
      },
      {
        title: 'If a save is damaged',
        csf: 'Recover',
        front: 'Restore it from a backup. That’s the only real fix for a lost save.',
        back: [
          {
            p: 'A game update plus outdated mods can ruin a save completely.',
            src: 'r/sims4cc, “Playing without internet access?”, 10/29/2026',
            url: SRC_URL.offline,
          },
          {
            p: 'Some saves won’t load without a certain piece of CC, so removing the broken file costs you the save too.',
            src: 'r/ModTheSims4, “Once I download certain cc my game won’t load without it”, 7/8/2026',
          },
        ],
      },
    ],
    callout: {
      title: 'No LE doesn’t mean a mod is fine',
      q: 'Here is the thing: her mods aren’t throwing Last Exception (LE) errors, which is why most people think they are perfectly fine ... Under the hood, they are completely outdated, yet they get a green light on status lists just because they don’t crash the game.',
      src: 'r/ModTheSims4, 9/11/2026',
      p: 'A mod can be broken without an LE or a crash. New interactions or options can quietly fail to show up.',
    },
  },
}

export const DONTS = [
  'Don’t reinstall the whole game first. People who did still had the problem, because a reinstall doesn’t touch the Mods folder.',
  'Don’t delete your whole Mods folder in a panic unless you downloaded something bad. If your game is only broken, you’d lose what you need to find the problem.',
  'Don’t assume a crash means a virus. Technical problems are much more common.',
]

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
