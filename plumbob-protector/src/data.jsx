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
  { text: 'Keep a list of your Mods and their creators.', csf: 'Identify' },
  { text: 'Sort Mods by creator or type, and keep a separate test folder for new downloads.', csf: 'Identify' },
  { text: 'Back up your saves and Mods folder before every game update.', csf: 'Identify' },
  { text: 'Download from the creator’s official page, not reuploads or link shorteners.', csf: 'Protect' },
  { text: 'Use an ad-blocker to avoid fake Download buttons.', csf: 'Protect' },
  { text: 'Install ModGuard to catch and block suspicious script mod behavior.', csf: 'Protect' },
  { text: 'Scan downloads with your antivirus before opening them.', csf: 'Protect' },
  { text: 'Check the file types; only .package and .ts4script are normal.', csf: 'Detect' },
]

export const SOURCES = [
  { name: 'Creator’s own page (Tumblr, Patreon)', said: 'Trusted when the creator has a credible history', tip: 'Download from the original page and avoid reuploads' },
  { name: 'CurseForge', said: 'Uploads are reviewed before being posted', tip: 'Verify the file types' },
  { name: 'The Sims Resource', said: 'Well-known, but lots of ads', tip: 'Use an ad-blocker and ignore fake Download buttons' },
  { name: 'Mod The Sims', said: 'Great archive, but less moderation now', tip: 'Check the file’s upload date and comments' },
  { name: 'Reuploads and link shorteners', said: 'Avoid sketchy websites reported by the community', tip: 'Skip these entirely' },
]

/* ---------- troubleshooting ---------- */

// Each step is a flip card. Front: title + summary. Back: details, each with an
// optional quote (q) and source (src, url).
export const PATHS = {
  bad: {
    kao: '(;ŏ﹏ŏ)',
    label: 'I downloaded something bad',
    blurb: 'A suspicious file, weird installer, or antivirus alert',
    short: 'Something bad',
    heading: 'Don’t panic! Do these in order',
    steps: [
      {
        title: 'Stop and avoid opening it',
        csf: 'Respond',
        front: 'Downloading itself may not be harmful, but running it is. Close your game and do not launch it to test if the mod is bad.',
        back: [
          {
            p: 'If you’re concerned about a file that you downloaded, but you haven’t run your game with it yet, you can still safely delete it.',
            src: 'Via r/sims4cc',
            url: 'https://www.reddit.com/r/sims4cc/comments/1k5mnmj/does_anyone_have_a_list_of_the_cc_creators_that/',
          },
        ],
      },
      {
        title: 'Delete it and scan',
        csf: 'Detect',
        front: 'Delete the file before scanning the file itself and your whole computer.',
        back: [
          {
            p: 'Immediately delete the file and run a virus scan on your device using free trusted tools, such as Windows Security.',
            src: 'Via r/sims4cc',
            url: 'https://www.reddit.com/r/sims4cc/comments/1aks58u/warning_malicious_mod_on_curseforge/',
          },
        ],
      },
      {
        title: 'Change your passwords on a trusted device',
        csf: 'Respond',
        front: 'People often skip this step; if you change a password on an infected device, the malware can steal the new one too.',
        back: [
          {
            p: 'Change your passwords from a different uninfected device. Malware from the Sims 4 mod attacks in 2024 stole browser logins, cookies, saved cards, and Steam and Telegram accounts.',
            src: 'Via F-Secure',
            url: 'https://www.f-secure.com/en/articles/malicious-mods-the-sims-4-infostealer-threatens-gamers-security',
          },
        ],
      },
      {
        title: 'Report it',
        csf: 'Respond',
        front: 'Reporting helps malicious downloads get taken down sooner for everyone. Alert the original creator, then share alerts with the community.',
        back: [
          {
            p: (
              <>
                <a className="text-link" href="#resources">ModGuard</a>, a tool that helps protect you from compromised
                files, can send reports for you, decreasing the time that compromised downloads are available. You can
                also post an alert in the Sims Discord servers or on Scarlet’s Realm.
              </>
            ),
            src: 'Via ModGuard',
            url: 'https://www.patreon.com/TwistedMexi/posts/modguard-mod-v1-98126153',
          },
        ],
      },
      {
        title: 'Rebuild carefully',
        csf: 'Recover',
        front: 'You may have to rebuild your Mods folder from scratch. Having a list of what you installed makes this process much easier.',
        back: [
          {
            p: (
              <>
                Put each file back through the <a className="text-link" href="#before">pre-download checklist</a> as you
                go.
              </>
            ),
          },
          {
            p: 'Starting now, keep a list of what you install, where it came from, and who created it for easier troubleshooting in the future.',
          },
        ],
      },
    ],
  },
  broken: {
    kao: '(×_×)',
    label: 'My game is broken',
    blurb: 'Crashes, errors, or a save that doesn’t load',
    short: 'Broken game',
    heading: 'Don’t panic! Do these in order',
    steps: [
      {
        title: 'Easy steps first',
        csf: 'Identify',
        front: 'Rule out the easy culprits first! If the game just updated, go to step 5 before you troubleshoot anything else.',
        back: [
          {
            p: 'Clear the cache, repair the game in the EA app, and check that mods are still turned on. If you just updated your game, skip to step 5.',
          },
        ],
      },
      {
        title: 'Test without script mods',
        csf: 'Detect',
        front: 'Because script mods are the first to break after a game update, take the files out of the Mods folder and run the game without them.',
        back: [
          {
            p: 'Script mods are a common cause of problems, but check where they are stored first. A script mod more than one folder deep in your Mods folder won’t load, which can look like a broken mod. Don’t mistake a misplaced script mod for a broken one!',
            src: 'Via EA Forums',
            url: 'https://forums.ea.com/discussions/the-sims-4-mods-and-custom-content-en/re-mccc-isnt-working/9169341',
          },
        ],
      },
      {
        title: 'The 50/50 method',
        csf: 'Detect',
        front: 'Take half of your files out of your Mods folder and start the game. Split whichever half still has the problem and repeat until only one file is left.',
        back: [
          {
            p: 'One of the most common and efficient tactics for troubleshooting. Although it takes time, having an organized folder by creator or category makes it much easier. Add new downloads in small batches rather than all at once.',
            src: 'Via r/Sims4',
            url: 'https://www.reddit.com/r/Sims4/comments/1xxz8fp/help_us_build_a_safemodding_guide_for_sims/',
          },
        ],
      },
      {
        title: 'Read the Last Exception',
        csf: 'Detect',
        front: 'A Last Exception (LE) is an error log the game writes when a mod fails, often naming the mod.',
        back: [
          {
            p: 'Because LEs can be hard to read, Better Exceptions by TwistedMexi reads them for you and can often tell you which file caused the error.',
            src: 'Via Better Exceptions',
            url: 'https://www.curseforge.com/sims4/mods/better-exceptions',
          },
        ],
      },
      {
        title: 'Wait after an update',
        csf: 'Recover',
        front: 'Many problems fix themselves once creators update their mods, so waiting can fix the issue.',
        back: [
          {
            p: (
              <>
                Waiting or playing offline after an update can help. Always check the{' '}
                <a
                  className="text-link"
                  href="https://forums.ea.com/category/the-sims-4-en/discussions/the-sims-4-mods-and-custom-content-en"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  EA forums<span className="sr-only"> (opens in a new tab)</span>
                </a>{' '}
                broken and updated mods thread, each mod’s creator page, and{' '}
                <a className="text-link" href="#resources">Scarlet’s Realm</a> before playing.
              </>
            ),
          },
        ],
      },
      {
        title: 'If a save is damaged',
        csf: 'Recover',
        front: 'Restore your save from a backup.',
        back: [
          {
            p: 'A game update combined with outdated mods can ruin a save, so play with caution. Make sure to back up your saves before every game update so you don’t lose your progress.',
          },
        ],
      },
    ],
    callout: {
      title: 'No LE doesn’t mean a mod is fine',
      p: 'Some mods don’t throw Last Exception (LE) errors, which makes it appear to be fine. However, they may be outdated under the hood while still being approved on status lists because they don’t crash the game. After an update, check the creator’s page for updates rather than relying on a lack of errors.',
      src: 'Via r/ModTheSims4',
      url: 'https://www.reddit.com/r/ModTheSims4/comments/1wdq0fk/i_started_checking_my_mods_in_sims_4_studio_and/',
    },
  },
}

export const DONTS = [
  'Do not reinstall the whole game first. The problem can still persist because a reinstall doesn’t affect the Mods folder.',
  'Do not delete your whole Mods folder unless you downloaded a malicious file. If your game breaks, you need that folder to find which mod is causing the problem.',
  'Do not assume a crash means a virus, since technical problems are often the culprit.',
]

/* ---------- resources ---------- */

export const RESOURCES = [
  {
    kao: 'φ(．．)',
    name: 'ModGuard',
    body: 'Blocks common virus attempts, finds the mod responsible, and alerts you and the ModGuard team.',
    href: 'https://www.patreon.com/TwistedMexi/posts/modguard-mod-v1-98126153',
  },
  {
    kao: '(⌐■_■)',
    name: 'Scarlet’s Realm',
    body: 'Daily tracker of working and broken mods, plus a form to report issues.',
    href: 'https://scarletsrealm.com/',
  },
  {
    kao: '(っ´▽`)っ',
    name: 'Luthienrising',
    body: 'Lists the mods and CC that broke or got updated after each patch, organized by creator.',
    href: 'https://forums.ea.com/users/luthienrising/63956?messages.widget.messagelistfornodebyrecentactivitywidget-tab-main-user-message-lists-0=newest',
  },
  {
    kao: '(๑•̀ㅂ•́)و✧',
    name: 'Sims Discord servers',
    body: 'Read mod updates and malware warnings from creators, and get help for your specific errors.',
    href: null,
  },
]

export const FOR_CREATORS = [
  'Use file hosts that you’ve checked yourself and skip ad links/link shorteners.',
  'Add preview images and clearly explain what is in each download.',
  'Warn players about known conflicts or issues.',
  'Turn on two-factor authentication for Patreon, CurseForge, and your email.',
  'Post a short changelog with each update so players know what changed.',
]
