// All Plumbob Protector content lives here so the components stay readable.
// Citations point at the posts in our coding sheet.

export const CSF = {
  identify: 'Identify',
  protect: 'Protect',
  detect: 'Detect',
  respond: 'Respond',
  recover: 'Recover',
}

export const CSF_LEGEND = [
  { key: 'identify', blurb: 'Know what you have', kao: '( ˘▽˘)っ' },
  { key: 'protect', blurb: 'Prevent problems', kao: '(๑•̀ㅂ•́)و✧' },
  { key: 'detect', blurb: 'Spot trouble', kao: '(°ロ°) !' },
  { key: 'respond', blurb: 'Act fast', kao: 'ε=ε=(ノ≧∇≦)ノ' },
  { key: 'recover', blurb: 'Get back to playing', kao: '(｡•ᴗ•｡)♪' },
]

export const WHY_RISK = [
  {
    kao: '(•̀ᴗ•́)و',
    title: 'Runs code',
    body: 'Script mods are programs that run on your computer. Installing one means trusting its creator.',
  },
  {
    kao: '(・・？)',
    title: 'No app store',
    body: 'Files come from creator sites, forums, and file-sharing links, and no one vets them for you.',
  },
  {
    kao: '(⊙_⊙)',
    title: 'Hard to verify',
    body: 'A stolen reupload can look identical to the original, and you cannot tell if the file was changed.',
  },
]

// Update these counts from the coding sheet before the final writeup.
export const REPORTED = {
  total: 154,
  rows: [
    { tag: 'No problem', count: 54, calm: true },
    { tag: 'Malware / virus scare', count: 53 },
    { tag: 'Download help', count: 31, calm: true },
    { tag: 'Game errors / conflicts', count: 19 },
    { tag: 'Scam / fake download page', count: 18 },
    { tag: 'Account / info theft', count: 11 },
    { tag: 'Corrupted / broken save', count: 10 },
    { tag: 'Phishing / social engineering', count: 2 },
  ],
}

export const FILE_TYPES = [
  {
    ext: '.package',
    kao: '(◕‿◕)',
    tone: 'safe',
    verdict: 'Normal',
    csf: 'identify',

    front:
      'Most CC: hair, clothing, makeup, skins, furniture, build/buy items, poses, etc. CAS items or Build/Buy items are always .package files. Can still break the game through a wrong version, a conflict, or a corrupted file.',

    backTitle: 'Under the hood',

    back: [
      'This is what nearly all CC is: hair, clothing, makeup, skins, furniture, build/buy items, poses, etc.',
      'Commenters treat it as the low-risk format.',
      'A .package can still break the game through a wrong version, a conflict, or a corrupted file.',
      'Plain .package files can go up to five folders deep, per the resource.cfg lines in the beginners’ guide post in our dataset.',
    ],

    quote:
      '"CC, such as CAS items or Build/Buy items, are always .PACKAGE files."',

    source: {
      text: 'r/sims4cc, does anyone have a list of the cc creators that were hacked??, 4/23/2025',
      url: 'https://www.reddit.com/r/sims4cc/comments/1k5mnmj/',
    },
  },

  {
    ext: '.ts4script',
    kao: '(・_・;)',
    tone: 'caution',
    verdict: 'Be careful',
    csf: 'protect',

    front:
      'Runs real code with the game; legitimate for gameplay mods, such as MCCC, UI Cheats, and functional objects. A gameplay mod with a script is expected, while hair, clothes, furniture, or poses with a script means stop and check.',

    backTitle: 'Under the hood',

    back: [
      'These contain actual Python code that runs with the game.',
      'They are legitimate for anything that changes gameplay, such as MCCC, UI Cheats, Wicked Whims, and functional objects.',
      'Script mods must sit in Mods or one folder deep, no further, or the game will not read them.',
      'People often think a mod is broken when it is really buried too deep.',
      'After every Sims update OR every mod update, make sure to re-check script files (these break the most often!).',
    ],

    quote:
      '"if cc clothing comes with a script file that can also be a red flag since those only come as .packages and dont need script files as theyre just clothes."',

    source: {
      text: 'r/thesims, Mods Are Not .exe/.bat Files. Ever., 6/29/2026',
      url: 'https://www.reddit.com/r/thesims/comments/1uigs1e/',
    },
  },

  {
    ext: '.exe / .bat',
    kao: '(╥﹏╥)',
    tone: 'danger',
    verdict: 'NEVER open these',
    csf: 'respond',

    front:
      'A mod has no reason to ship a program. This malware can steal browser logins, cookies, and saved cards. Do not open it "just to see."',

    backTitle: 'Under the hood',

    back: [
      'The PSA "Mods Are Not .exe/.bat Files. Ever." appears in our dataset twice, and its top comments are the highest voted things we collected at 330, 156, 74, 47, and 42.',
      'During the SimFileShare account hacks, commenters warned specifically about install.exe and install.bat appearing inside CC zips.',
      'The Akira infostealer stole browser logins, cookies, and saved cards, took Steam and Telegram account info, scanned the clipboard for crypto addresses, took screenshots, and added itself to Windows startup.',
      'The advice there was to wipe and reinstall Windows. :(',
      'Do not open it "just to see."',
    ],

    quote:
      '"anything that ends with .exe it\'s most definitely not safe."',

    source: {
      text: 'r/sims4cc, does anyone have a list of the cc creators that were hacked??, 4/23/2025',
      url: 'https://www.reddit.com/r/sims4cc/comments/1k5mnmj/',
    },
  },
]

export const CHECKLIST = [
  {
    id: 'creator',
    label: 'Known creator?',
    csf: 'identify',
    why: 'You know who made this, or people you trust recommend them. Imposter accounts copy real names, so check the spelling and how new the account is.',
    quote:
      '"If the name is mispelled, or the account is new, for a modder you know has been around for a long time, it’s likely an imposter."',
    source: {
      text: 'r/sims4cc, Modding Safely / Malware / Modguard, 11/12/2024',
      url: 'https://www.reddit.com/r/sims4cc/comments/1gpwmdv/',
    },
  },
  {
    id: 'official',
    label: 'Official page?',
    csf: 'identify',
    why: 'The creator’s own page, not a reupload, a mirror, or a bulk CC folder. Downloading direct gets you the current version.',
    quote: '"NEVER download someone’s CC folder, it could have anything in it."',
    source: {
      text: 'r/sims4cc, CC confusion on why theres configs, 7/29/2026',
      url: 'https://www.reddit.com/r/sims4cc/comments/1v9q6re/',
    },
  },
  {
    id: 'shorteners',
    label: 'No link shorteners?',
    csf: 'detect',
    why: 'No AdFly, Linkvertise, survey wall, pop-up, or redirect on the way to the file. And never paste a command a website hands you.',
    quote:
      '"DO NOT do the steps it tells you ... those steps have you paste in to download something to your pc. It targets passwords and logins."',
    source: {
      text: 'r/sims4cc, Info Sharing About Virus Attacks, 11/1/2026',
      url: 'https://www.reddit.com/r/sims4cc/comments/1xkwqjz/info_sharing_about_virus_attacks/',
    },
  },
  {
    id: 'filetypes',
    label: 'Right file types?',
    csf: 'detect',
    why: 'The zip holds .package files, plus .ts4script only for a gameplay mod. Nothing ending in .exe or .bat.',
    quote:
      '"Do NOT run any .exe or .bat files."',
    source: {
      text: 'r/sims4cc, does anyone have a list of the cc creators that were hacked??, 4/23/2025',
      url: 'https://www.reddit.com/r/sims4cc/comments/1k5mnmj/',
    },
  },
  {
    id: 'scanned',
    label: 'Scanned?',
    csf: 'protect',
    why: 'You scanned the file, and ModGuard and your antivirus are running. A clean scan lowers the odds, it does not clear the file.',
    quote:
      '"ModGuard is confirmed not to detect it, so don’t solely rely on it. Though its still useful to keep installed!"',
    source: {
      text: 'r/sims4cc, does anyone have a list of the cc creators that were hacked??, 4/23/2025',
      url: 'https://www.reddit.com/r/sims4cc/comments/1k5mnmj/',
    },
  },
  {
    id: 'backup',
    label: 'Backed up?',
    csf: 'recover',
    why: 'Your saves and Mods folder are backed up before anything new goes in. A backup is the only real fix for a lost save.',
    quote: '"basically killed her save and she lost all the work."',
    source: {
      text: 'r/sims4cc, Playing without internet access?, 10/29/2026',
      url: 'https://www.reddit.com/r/sims4cc/comments/1xick7u/',
    },
  },
]

export const PRACTICES = [
  {
    heading: 'Before you download',
    csf: 'identify',
    items: [
      'Go to the creator’s own page rather than a search result, a mirror, or a reupload. You get the current version, and they get the credit.',
      'Check the account name letter by letter, and treat a brand new account for a long-standing modder as an imposter.',
      'Skip CC dumps and bulk "best mods" folders. You cannot review what you did not choose.',
      'Look at the update date and the patch notes. A sudden update with no notes is the tampering tell.',
      'Run an ad blocker, and back out of AdFly, Linkvertise, and survey walls.',
      'Never paste a command a website tells you to run, whatever it claims to be verifying.',
    ],
  },
  {
    heading: 'When you open the file',
    csf: 'detect',
    items: [
      'Open the zip and read the listing before anything goes into Mods.',
      'Confirm the file types, and treat a script attached to plain CC as a mismatch.',
      'Know which odd files are fine so you do not delete working mods. A .dat is just data, and config or JSON files are usually zip leftovers.',
      'Scan anything you are unsure about, and keep ModGuard installed while knowing its limits.',
      'Turn on file extensions in Windows. Our addition, not something our data says.',
    ],
  },
  {
    heading: 'When you install',
    csf: 'protect',
    items: [
      'Add new files in small batches so you know what to blame.',
      'Keep script mods in Mods or one folder deep, no further. Plain CC can sit deeper.',
      'Keep a list of what you installed, where it came from, and when it was updated. It saves hours at patch time.',
      'Leave resource.cfg alone. The game generates it.',
    ],
  },
  {
    heading: 'Around game updates',
    csf: 'detect',
    items: [
      'Expect script mods to break first, and re-check them after every patch.',
      'Consider waiting a few days, or playing offline, before updating.',
      'If the game will not start, pull script mods first, then halve the Mods folder repeatedly.',
      'Use Better Exceptions to read the error and Sims 4 Studio to inspect the package.',
    ],
  },
  {
    heading: 'Follow the community',
    csf: 'identify',
    items: [
      'Watch the places that post alerts first: the Sims After Dark Discord, Scarlet’s Realm, and creator Discords.',
      'Check the EA forums broken mods thread on patch day.',
      'When a hub or a creator account is compromised, pause downloads from it rather than judging file by file.',
    ],
  },
]

export const PATHS = {
  suspicious: {
    id: 'suspicious',
    kao: '(;ŏ﹏ŏ)',
    label: 'I downloaded something bad',
    blurb: 'A suspicious file, a weird installer, an antivirus alert',
    steps: [
      {
        csf: 'respond',
        text: 'Stop, and do not open it again. Close the game. Downloading alone is usually not the infection, running it is.',
      },
      {
        csf: 'respond',
        text: 'Delete the file and run a full scan. Scan the file itself as well as the computer.',
      },
      {
        csf: 'respond',
        text: 'Change your passwords from a device you trust. Typing a new password on an infected machine hands that one over too.',
      },
      {
        csf: 'respond',
        text: 'Sign out everywhere and re-enroll MFA. Stolen session cookies replay past a password change on their own.',
      },
      {
        csf: 'recover',
        text: 'Report it to the creator and to the community, since these uploads are usually hijacked accounts, and reporting shortens everyone else’s exposure.',
      },
      {
        csf: 'recover',
        text: 'Rebuild carefully. A list of what you installed turns a rebuild into an afternoon instead of a month.',
      },
    ],
  },
  broken: {
    id: 'broken',
    kao: '(×_×)',
    label: 'My game is broken',
    blurb: 'Crashes, errors, or a save that will not load',
    steps: [
      {
        csf: 'identify',
        text: 'Rule out the easy ones. Clear the cache, repair the game through the EA app, and check that mods are still enabled. If the game just patched, go to the waiting step first.',
      },
      {
        csf: 'detect',
        text: 'Pull script mods first. They break more often than .package files, and they break first after a patch.',
      },
      {
        csf: 'detect',
        text: 'The 50/50 method: take half the Mods folder out, start the game, then halve whichever half still has the problem. Slow, reliable, and much faster with an organised folder.',
      },
      {
        csf: 'detect',
        text: 'Read the Last Exception. Better Exceptions names the failing mod, and Sims 4 Studio inspects the package. Catch: no LE does not mean a mod is fine, since an outdated one can quietly block new options without crashing.',
      },
      {
        csf: 'recover',
        text: 'After a patch, wait. Many breakages fix themselves once creators update, so check the status lists instead of guessing.',
      },
      {
        csf: 'recover',
        text: 'If a save is already damaged, restore from a backup. That is the only real fix in our data.',
      },
    ],
  },
}

export const THREATS = [
  {
    kao: '(ﾟﾛﾟ)',
    title: 'Fake verification pages',
    csf: 'detect',

    front:
      'Never paste a command a website tells you to run, whatever it claims to be verifying.',

    backTitle: 'Under the hood',

    back: [
      'These steps have you paste in something to download to your PC, targeting passwords and logins.',
      'Run an ad blocker and back out of AdFly, Linkvertise, and survey walls.',
      'Our data has people stuck on download chains that are filled with ads and never take them to the actual download.',
      'Never paste a command a website tells you to run, whatever it claims to be verifying.',
    ],

    source: {
      text: 'r/sims4cc, Info Sharing About Virus Attacks, 11/1/2026',
      url: 'https://www.reddit.com/r/sims4cc/comments/1xkwqjz/info_sharing_about_virus_attacks/',
    },
  },

  {
    kao: '(º﹃º)',
    title: 'Compromised creator accounts',
    csf: 'identify',

    front:
      'When a hub or a creator account is compromised, pause downloads from it instead of judging file by file.',

    backTitle: 'Under the hood',

    back: [
      'Go to the creator’s own page rather than a search result, a mirror, or a reupload.',
      'Check the account name letter by letter. If the name is misspelled or the account is new for a long-standing modder, it may be an imposter.',
      'Look at the update date and the patch notes before you grab an update.',
      'Make sure that any update comes with patch notes, and check to see if the creator has mentioned the new upload on social media.',
      'In our data, the uploads were usually hijacked accounts rather than the creator going bad.',
    ],

    source: {
      text: 'r/Sims4, Warning that ModTheSims has multiple compromised accounts, 3/1/2026',
      url: 'https://www.reddit.com/r/Sims4/comments/1ri85o4/warning_that_modthesims_has_multiple_compromised/',
    },
  },

  {
    kao: '(＠_＠)',
    title: 'What malware can steal',
    csf: 'respond',

    front:
      'Malware can steal browser logins, cookies, saved cards, and account information. Change your passwords from a device you trust.',

    backTitle: 'Under the hood',

    back: [
      'The Akira infostealer stole browser logins, cookies, and saved cards.',
      'It took Steam and Telegram account information, scanned the clipboard for crypto addresses, and took screenshots.',
      'It added itself to Windows startup.',
      'Delete the suspicious file and run a full scan.',
      'Order matters. Changing a password while typing it on an infected machine can hand over the new one too.',
      'The advice in the reverse engineering comment was to switch the computer off and reinstall Windows.',
    ],

    source: {
      text: 'r/thesims, PLEASE DO NOT DOWNLOAD MODS OR CC FROM CURSEFORGE, TSR, OR MODTHESIMS FOR THE TIME BEING, 2/8/2024',
      url: 'https://www.reddit.com/r/thesims/comments/1am4gpv/',
    },
  },
]

export const RESOURCES = [
  {
    kao: '(๑•̀ㅂ•́)و✧',
    name: 'ModGuard',
    body: 'Blocks script mods from doing things you did not expect, like contacting outside servers, and names the mod that tried.',
    href: 'https://twistedmexi.com/',
    label: 'twistedmexi.com',
    csf: 'protect',
  },
  {
    kao: 'φ(．．)',
    name: 'Scarlet’s Realm',
    body: 'Lists of broken and updated mods, plus malware alerts the community links to first.',
    href: 'https://scarletsrealm.com/',
    label: 'scarletsrealm.com',
    csf: 'detect',
  },
  {
    kao: '(⌐■_■)',
    name: 'EA broken mods thread',
    body: 'Patch-day tracking of which mods broke and which are fixed. The reference people in our data actually open.',
    href: 'https://answers.ea.com/t5/Mods-Custom-Content/forum-board/3274',
    label: 'answers.ea.com',
    csf: 'detect',
  },
  {
    kao: '(っ´▽`)っ',
    name: 'VirusTotal',
    body: 'Upload a file and see what many scanners say. One odd flag can be a false alarm, so read the pattern.',
    href: 'https://www.virustotal.com/',
    label: 'virustotal.com',
    csf: 'detect',
  },
  {
    kao: '(＾▽＾)',
    name: 'Sims 4 Studio',
    body: 'The free tool creators use to build and inspect CC. It is also how you see what a package really overrides.',
    href: 'https://sims4studio.com/',
    label: 'sims4studio.com',
    csf: 'identify',
  },
  {
    kao: '(づ｡◕‿‿◕｡)づ',
    name: 'Sims Discord servers',
    body: 'Helpers can read your exact error and walk you through it. Alerts land here before they reach the subreddits.',
    href: 'https://discord.gg/thesims',
    label: 'community Discords',
    csf: 'recover',
  },
]

export const FOR_CREATORS = [
  'Use file hosts you have checked yourself. Skip ad links and link shorteners.',
  'Add preview images and say exactly what is in each download.',
  'Warn players about known conflicts or issues up front.',
  'Turn on two-factor authentication for Patreon, CurseForge, and your email, since hijacked creator accounts are how most of these waves started.',
  'Post a note when you push an update, so players can tell it is really you.',
  'Publish a file hash, or at least a consistent filename, so a reupload is easy to spot.',
]