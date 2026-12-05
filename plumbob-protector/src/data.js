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
    front: 'Hair, clothes, furniture, and most mods. This is what CC should look like.',
    csf: 'identify',
    backTitle: 'Under the hood',
    back: [
      'A DBPF container: meshes, textures, images, and tuning XML. The game parses it as data, so it is not an ordinary code-execution path.',
      'The risk here is integrity and provenance, not format. A tampered or outdated package can override tuning and silently change behaviour without ever crashing.',
      'So verify the uploader and the update date, and open the file in Sims 4 Studio if you want to see what it actually overrides.',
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
    front: 'A script mod. It runs code, so only install it from a creator you trust.',
    csf: 'protect',
    backTitle: 'Why this one is a trust decision',
    back: [
      'A .ts4script is a ZIP of Python that the game imports at launch. That is arbitrary code execution inside the game process, at your user account’s privileges, with the same filesystem and network reach as anything else you run.',
      'So every script mod is a supply-chain decision about three parties: the creator, the host, and whichever account actually uploaded the file.',
      'Loader quirk worth knowing: scripts only load from Mods or one folder down. Nest one deeper and it silently never runs, which also hides it from your own review.',
      'ModGuard is egress control for script mods, not antivirus. It blocks ts4scripts that try to open internet connections and names the culprit. It did not detect the April 2025 wave.',
    ],
    quote:
      '"if cc clothing comes with a script file that can also be a red flag since those only come as .packages."',
    source: {
      text: 'r/thesims, Mods Are Not .exe/.bat Files. Ever., 6/29/2026',
      url: 'https://www.reddit.com/r/thesims/comments/1uigs1e/',
    },
  },
  {
    ext: '.zip / .rar',
    kao: '(・_・;)',
    tone: 'caution',
    verdict: 'Be careful',
    front: 'An archive. Unzip it first, then check what is inside before it goes in Mods.',
    csf: 'detect',
    backTitle: 'Treat the archive listing as a manifest',
    back: [
      'A container carries no risk by itself. What matters is the inventory inside it, so read the listing before you extract.',
      'You want .package files, plus .ts4script only for a gameplay mod. An "installer", a setup program, or a loose script beside plain CC is the mismatch to catch.',
      'Watch for double extensions and long runs of spaces in a filename, both of which hide the real ending.',
      'Windows hides known extensions by default, so turn them on in File Explorer or this whole check is invisible to you.',
    ],
    quote:
      '"I always look in Zip folders before I unzip just to make sure that there aren’t any extra files."',
    source: {
      text: 'r/sims4cc, Better BuildBuy Data Folder, 8/31/2026',
      url: 'https://www.reddit.com/r/sims4cc/comments/1w3gdiu/',
    },
  },
  {
    ext: '.exe  .bat',
    kao: '(╥﹏╥)',
    tone: 'danger',
    verdict: 'Red flag',
    front: 'Programs. CC should never come as these. Do not open them.',
    csf: 'respond',
    backTitle: 'What the 2024 payload actually did',
    back: [
      'The February 2024 wave dropped a Python infostealer called Akira: a pynth directory in %temp% and a running python process.',
      'Persistence was a registry Run key, reg add HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run /v updater /d Update.exe, so it came back on every boot.',
      'It drove a Chromium instance to lift saved logins, cookies, autofill, and cards from every modern browser, took Steam and Telegram session data, scraped the clipboard for wallet addresses, and screenshotted the desktop.',
      'It also did host recon and evasion: IP and geolocation lookups, hosting-provider checks, anti-VM and anti-sniffing, and traffic encrypted with its own certificate. Exfil went to api.gofile.io and oshi.at, C2 was cladrepublic.com, and it wormed through Discord via an injected script.',
      'Which is why rotating passwords is not the whole fix. Stolen session cookies replay straight past MFA, so sign out everywhere and re-enroll, from a machine you never ran the file on.',
    ],
    quote:
      '"anything that ends with .exe it’s most definitely not safe."',
    source: {
      text: 'r/thesims, PLEASE DO NOT DOWNLOAD MODS OR CC FROM CURSEFORGE, TSR, OR MODTHESIMS, 2/8/2024',
      url: 'https://www.reddit.com/r/thesims/comments/1am4gpv/',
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
    title: 'The fake "verify you are human" page',
    csf: 'detect',
    front:
      'A full screen page says to press a few keys and paste something to prove you are human. Players in our data hit this one in November 2026.',
    backTitle: 'Clipboard injection, or paste-and-run',
    back: [
      'The page silently writes a command into your clipboard, then social-engineers you into pasting it into the Run dialog or a terminal.',
      'That moves execution out of the browser sandbox entirely, so there is no malicious download for the browser or an extension to block, and the victim performs the install themselves.',
      'The tell is simple and worth teaching as an absolute: a real captcha never asks you to paste anything anywhere.',
    ],
    source: {
      text: 'r/sims4cc, Info Sharing About Virus Attacks, 11/1/2026',
      url: 'https://www.reddit.com/r/sims4cc/comments/1xkwqjz/info_sharing_about_virus_attacks/',
    },
  },
  {
    kao: '(º﹃º)',
    title: 'A trusted site serving a bad file',
    csf: 'identify',
    front:
      'CurseForge, TSR, ModTheSims, and SimFileShare have all hosted compromised uploads. The site was not the attacker.',
    backTitle: 'Supply-chain compromise through maintainer accounts',
    back: [
      'Attackers stole creator credentials and pushed poisoned updates to items that already had years of downloads and good reviews, so reputation signals kept pointing the wrong way.',
      'The signature is a quiet update: an existing, well-reviewed file revised with no patch notes and no mention anywhere the creator normally posts.',
      'Detection lag is the reason the community says to pause an entire hub rather than judge file by file. During a wave you cannot tell a clean item from a poisoned one by looking.',
      'Practical consequence: weight the upload and update dates over download counts and star ratings.',
    ],
    source: {
      text: 'r/Sims4, Warning that ModTheSims has multiple compromised accounts, 3/1/2026',
      url: 'https://www.reddit.com/r/Sims4/comments/1ri85o4/warning_that_modthesims_has_multiple_compromised/',
    },
  },
  {
    kao: '(＠_＠)',
    title: 'After an infostealer, a password change is not enough',
    csf: 'respond',
    front:
      'People in our data changed their passwords and still lost Discord, Facebook, and EA accounts afterwards.',
    backTitle: 'Session tokens outlive the password',
    back: [
      'Modern stealers take session cookies as well as credentials. A replayed cookie authenticates an already-signed-in session, so it never meets your new password and never prompts for MFA.',
      'The fix is to invalidate sessions: sign out of all devices, rotate the password, then re-enroll MFA, in that order and from a clean machine.',
      'Then check what the attacker may have left behind: mail forwarding rules, recovery addresses, and connected or OAuth apps on your email, Discord, and EA accounts.',
      'In our data the account most often lost first was the one used to sign in everywhere else, which makes email the first thing to secure.',
    ],
    source: {
      text: 'r/sims4cc, having to rebuild mod foldier after virus/malware, 7/1/2026',
      url: 'https://www.reddit.com/r/sims4cc/comments/1ukopbt/having_to_rebuild_mod_foldier_after_virusmalware/',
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