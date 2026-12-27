/*
  SUDUMANN catalog — the single place that lists every game and app.
  Every page (Games, Apps, Coming soon, Install help, app detail) is built from this file.

  To publish a new build:
    1. Copy the file into downloads/ (e.g. downloads/OGFlac.apk).
    2. Edit that app's entry below: file, version, size and sha256.
         certutil -hashfile downloads\OGFlac.apk SHA256
    3. Commit and push. Download counts and reviews are kept per app id / platform, so they carry over.

  A file with  file: ''  shows as a greyed-out "Soon" button.
  kind: 'game' | 'app' | 'soon'   (soon = shown on the Coming soon page, no downloads yet)
  Cards without a screenshot use  art: { tint, glyph }  (tint = CSS class t-<tint>, glyph = icon id i-<glyph>).
  Released apps and games also need  problem: and solution:  (the home page slideshow).
  play: the Google Play URL, once an app is listed there (files: [] if there is no direct download).
  repo: a source code URL, for something offered from GitHub instead of a download (files: []).
  The detail page also shows these when an entry has them:  features: [text], note: text (in the download
  box), shots: [{ src, alt }] (screenshot strip).
  Keep every id lowercase letters, numbers and hyphens only (it is also the key in the reviews database).
*/
window.SUDUMANN_CATALOG = [
  {
    id: 'mirattal-adi', kind: 'game', name: 'Mirattal Adi', kicker: 'Action · 1–2 players',
    problem: 'Two of you, and nothing quick to play together?',
    solution: 'Team up as two kitten knights, or go solo, and hold off the undead horde night after night.',
    desc: 'Two kitten knights defend their school against an endless undead horde, with a boss every fifth night. Local co-op on one keyboard, fully playable in English and தமிழ்.',
    cover: 'assets/img/mirattal-adi.webp', coverAlt: 'Mirattal Adi title screen with the two kitten knights, Peace and Terror',
    icon: 'assets/img/icon-mirattal-adi.webp',
    files: [
      { platform: 'android', file: 'downloads/MirattalAdi.apk', version: '1.0', min: '7.0', size: '734 KB', sha256: '4472aff02f285cfc6ea70135c89cb8ab937559c8a03abe1735dc2090ec47bc2a' },
      { platform: 'windows', file: '' }
    ]
  },
  {
    id: 'cereal-pawer', kind: 'game', name: 'Cereal Pawer', kicker: 'Action · Stealth',
    problem: 'Want a few minutes of sneaky fun, even with no signal?',
    solution: 'Play a masked cat who steals the cereal while the house sleeps. Hide, freeze and tiptoe past everyone.',
    desc: 'A sneaky cat stealth game. Meet Mittai, a masked kitty with a sweet tooth, and steal the breakfast cereal while the whole house sleeps.',
    cover: 'https://play-lh.googleusercontent.com/pcsb/AEecphaDHyQWyf-WidP4nnIyi_yjr_KXnt2Xs4P_PxuSA2kKSefdGbnEssDEKzW6kHAocIZd1H91zCTsh8P3Yt1c9dKMYAI-cJui=w1052-h592', coverAlt: 'Cereal Pawer gameplay',
    icon: 'https://play-lh.googleusercontent.com/pcsb/AEecphb62JRh9h-KbjgwnEqgmXmkQ2mW0B4g34M-l5yKm7i32lC93PPGzFc75n8YFNm4YqS6PU4AkAVVyy7PpBnFcx4uJUEzTJ_Y=s192',
    play: 'https://play.google.com/store/apps/details?id=com.sudumann.cerealpawer',
    extras: ['Contains ads', 'Works offline'],
    features: [
      'Hand-built stealth levels across story chapters',
      'Easy touch controls: change lanes, hide and Paw-nap sleepy people',
      'Up to 3 stars per level',
      'Costume cats and upgrades bought with Cereal Coins',
      'Comic-style story panels with a sprinkling of Tamil Nadu charm',
      'No account needed, and progress is saved on your phone'
    ],
    shots: [
      { src: 'https://play-lh.googleusercontent.com/pcsb/AEecphaDHyQWyf-WidP4nnIyi_yjr_KXnt2Xs4P_PxuSA2kKSefdGbnEssDEKzW6kHAocIZd1H91zCTsh8P3Yt1c9dKMYAI-cJui=w1052-h592', alt: 'Cereal Pawer screenshot 1' },
      { src: 'https://play-lh.googleusercontent.com/pcsb/AEecphZMyTrBjSvGy51r62VCANaI6TP1AQMs8SVgoc1aBFxs1M4AxSwAYnJ_gkQaVmYM-Z_X855M5qLOnZ0MGJ9_lNFZX41QGQ=w1052-h592', alt: 'Cereal Pawer screenshot 2' },
      { src: 'https://play-lh.googleusercontent.com/pcsb/AEecphaAFW-bmBxOkAloy1DMJ_jZ9o3ufip9Rn7lMObQYL6wZXWtU440rOTiDayZyJpMFfplKaIEs7oLoKO3-cw8Suj_EXqPs4k=w1052-h592', alt: 'Cereal Pawer screenshot 3' },
      { src: 'https://play-lh.googleusercontent.com/pcsb/AEecphYscrXFSksM773SlnCkGOE7fNBew7FDq1yTjbji50kl7GdZBVg9KA0RmIsiqCODt8O6N7-6yExiWJB1GIsCzVo6tbrfNA=w1052-h592', alt: 'Cereal Pawer screenshot 4' },
      { src: 'https://play-lh.googleusercontent.com/pcsb/AEecpha5DwZ2Xg3Ibur7dlwueJ7EYeZMeSrAFwFFi8PWevFX66zc6SKt89tytYuv-iOKTExAaG8gfrm1nap9uUTuMYzgACdoy7w=w1052-h592', alt: 'Cereal Pawer screenshot 5' }
    ],
    files: []
  },
  {
    id: 'allergic-panda', kind: 'game', name: 'Allergic Panda', kicker: 'Casual · Family',
    problem: 'Looking for a calm game the whole family can play?',
    solution: 'Swipe Pip the panda to catch safe snacks and dodge allergens, with no timer and no harsh game over.',
    desc: 'A warm, hand-drawn, swipe-to-catch adventure. Pip is a brave little panda born with a tummy full of allergies: catch the safe snacks and dodge the rest.',
    cover: 'https://play-lh.googleusercontent.com/2epadyaXtjxerkVV3Sj0hCBn6LpWQDJ56Q60TYNqj7o-TXGdJp6EeQNCtS0UvGU9AvDD0AqCsOicten-MIu0nA=w1052-h592', coverAlt: 'Allergic Panda title screen', coverFit: 'contain',
    icon: 'https://play-lh.googleusercontent.com/MqdNoS1M13r98i7rIbD1t7y-k2Bz3ZSOuJkZkyXNTNGuRumzIEhu4Uw7o2c6fR3SIFH_D07QJQYh2gVYDooQW0w=s192',
    play: 'https://play.google.com/store/apps/details?id=com.allergicpanda.game',
    extras: ['Contains ads'],
    features: [
      'One simple rule: catch safe food, dodge allergens',
      '8 storybook worlds with 120 gentle levels',
      'A new animal friend in each world',
      'No timer pressure and nothing lost when you miss a snack'
    ],
    shots: [
      { src: 'https://play-lh.googleusercontent.com/2epadyaXtjxerkVV3Sj0hCBn6LpWQDJ56Q60TYNqj7o-TXGdJp6EeQNCtS0UvGU9AvDD0AqCsOicten-MIu0nA=w1052-h592', alt: 'Allergic Panda screenshot 1' },
      { src: 'https://play-lh.googleusercontent.com/1OURHufBHo9kWD3WhlOLmms_N4MvLtMk8Wzz08n15iapn01u3URO77Ve-tpAPEVcwtunxzL_Xw6lffKcdDsz=w1052-h592', alt: 'Allergic Panda screenshot 2' },
      { src: 'https://play-lh.googleusercontent.com/se2FPDKcDfcUpybeMe08NmHPav5rxUholk-8pKzrhkM2nyRDJeFN4aKpFqhb3a3kq-ebyGlq_ZLs5iJgb3DPHZ0=w1052-h592', alt: 'Allergic Panda screenshot 3' },
      { src: 'https://play-lh.googleusercontent.com/prccg5A_61XbDnVWbL23X_0y5rGk-sUVzx-BOSsV2S8_gZVMNHcuBbhS8quGnfQ6swBzyy2Z-P8yFRhLhwnZ7_8=w1052-h592', alt: 'Allergic Panda screenshot 4' },
      { src: 'https://play-lh.googleusercontent.com/Smtg9-9aQUvDOWR6FbSB4CCv8P6KDSyhTNgTJkIZwCDJY0jXBhn6nGXc-A26pJATUZusBbHiVYFM_W1X1Jxz3g=w1052-h592', alt: 'Allergic Panda screenshot 5' },
      { src: 'https://play-lh.googleusercontent.com/0-kfXiL42LUh0OtcogXAE-LLMSF6RzRFVUW1rdL1mjDIHQ_k5O3ZofJJuIDYkr0wHV9sQ0m7glGAscBnGURD=w1052-h592', alt: 'Allergic Panda screenshot 6' },
      { src: 'https://play-lh.googleusercontent.com/BwMt7HrQ0EJ5vm2JxzvR5mX43XorYzlXI7EEnuPjWgkxmLhveCL_MzO25Rl1P0kc75ohpSHTo_NlGGZLzs4vzA=w1052-h592', alt: 'Allergic Panda screenshot 7' }
    ],
    files: []
  },
  {
    id: 'neon-flytron', kind: 'game', name: 'Neon Flytron', kicker: 'Arcade · Survival',
    problem: 'A few spare minutes and no signal?',
    solution: 'A survival run that plays offline and asks for no permissions. Dodge drones and mines and beat your best time.',
    desc: 'Steer a neon spacecraft through drones, mines and a collapsing shockwave ring. Grab reactor cells, stay in the clear and beat your best time. Plays offline, asks for no permissions.',
    cover: 'assets/img/neon-flytron.webp', coverAlt: 'Neon Flytron — endless space survival',
    icon: 'assets/img/icon-neon-flytron.webp',
    play: 'https://play.google.com/store/apps/details?id=com.buttermilkstudios.neonflytron',
    files: [
      { platform: 'android', file: 'downloads/NeonFlytron.apk', version: '1.0.1', min: '8.0', size: '890 KB', sha256: 'ecb5df25a51ea6a230aa51f792d0d57a90d44991e2135f2ac086d242450d01c9' }
    ]
  },

  {
    id: 'og-flac', kind: 'app', name: 'OG Flac', kicker: 'Music player · Hi-res',
    problem: 'Want your lossless music to reach your DAC untouched?',
    solution: 'OG Flac plays FLAC, WAV, AIFF and DSD with bit-perfect USB output, bass and EQ controls when you want them, and no ads.',
    desc: 'A hi-res music player for Android and Windows. Plays FLAC, WAV, AIFF and DSD through a 64-bit engine, with bit-perfect USB DAC output. No ads, no account, works fully offline.',
    cover: 'assets/img/og-flac.jpg', coverAlt: 'OG Flac from SUDUMANN',
    icon: 'assets/img/icon-og-flac.jpg',
    extras: ['English + தமிழ்'],
    features: [
      'Lossless FLAC, WAV, AIFF, ALAC and DSD, with MP3 and AAC when you want them',
      'Bit-perfect output to a USB DAC: Android 14 or newer, or WASAPI exclusive on Windows',
      'PunchBass, Clarity, a 10-band EQ, stereo width and reverb, all processed in 64-bit',
      'Gapless playback, and a spinning record you can scrub like a jog wheel',
      'Visualizers in your album’s colours, including analog VU meters, and an OLED black look',
      'Search, artist and album views, and filters by tempo and audio quality'
    ],
    note: 'Had OG Flac 1.6.0 or older on Android? This version installs as a separate app, and settings don’t carry over. You can remove the old one.',
    shots: [
      { src: 'assets/img/og-flac/phone-now-playing.jpg', alt: 'Now Playing on a phone, with the spinning record and spectrum' },
      { src: 'assets/img/og-flac/phone-vu-meters.jpg', alt: 'Analog VU meters on a phone, OLED black' },
      { src: 'assets/img/og-flac/phone-sound.jpg', alt: 'Sound engine settings: Pure mode, PunchBass and Clarity' },
      { src: 'assets/img/og-flac/phone-filters.jpg', alt: 'Library filters by tempo and quality' },
      { src: 'assets/img/og-flac/pc-library.jpg', alt: 'OG Flac for Windows: the library with Now Playing alongside' },
      { src: 'assets/img/og-flac/pc-now-playing.jpg', alt: 'OG Flac for Windows: Now Playing and Up Next' },
      { src: 'assets/img/og-flac/pc-vu-meters.jpg', alt: 'OG Flac for Windows: analog VU meters' }
    ],
    play: 'https://play.google.com/store/apps/details?id=com.sudumann.ogflac',
    files: [
      { platform: 'android', file: 'downloads/OGFlac.apk', version: '1.9.0', min: '7.0', size: '6.8 MB', sha256: '6da12ace53b98bae33887b738937937dde418e6c4fdae95f7f3d24b2a0fcd94d' },
      { platform: 'windows', file: 'downloads/OGFlac-Setup.exe', version: '1.3.0', size: '46.8 MB', sha256: 'a3250d0946d47e557a21085f1472431e37bc6bfb0828b7f901044a6c8c453a86' }
    ]
  },
  {
    id: 'jmeter-reloaded', kind: 'app', name: 'JMeter Reloaded', kicker: 'Load testing · Desktop',
    problem: 'Load testing in a tool that feels dated, with reports that never say pass or fail?',
    solution: 'A modern take on Apache JMeter, with a live dashboard and reports that can fail a build when a limit is missed.',
    desc: 'An unofficial, modernised fork of Apache JMeter with new themes, a project explorer and tabs, and interactive reports. Your .jmx test plans, plugins and command line work as before.',
    cover: 'assets/img/jmeter-reloaded/live-dashboard-dark.png', coverAlt: 'JMeter Reloaded running a test with the Live Dashboard open',
    icon: 'assets/img/icon-jmeter-reloaded.png',
    repo: 'https://github.com/Sudumann/JMeter.Reloaded',
    extras: ['Open source', 'Java 17+'],
    features: [
      'Six themes, a command palette and a VS Code style explorer',
      'Live Dashboard inside JMeter while the test runs',
      'Interactive HTML report that works offline',
      'Pass or fail limits, and comparison with an earlier run',
      'AI assistant that drafts test plans, with your own API key or Ollama',
      'Bundled plugins, including Custom Thread Groups and PerfMon'
    ],
    note: 'Not an official Apache Software Foundation release. Apache JMeter is a trademark of the Apache Software Foundation.',
    shots: [
      { src: 'assets/img/jmeter-reloaded/live-dashboard-dark.png', alt: 'Live Dashboard during a test run' },
      { src: 'assets/img/jmeter-reloaded/main-light.png', alt: 'Main window in the Soft Light theme' },
      { src: 'assets/img/jmeter-reloaded/command-palette.png', alt: 'Command palette' },
      { src: 'assets/img/jmeter-reloaded/report-overview-light.png', alt: 'HTML report overview' },
      { src: 'assets/img/jmeter-reloaded/report-limits.png', alt: 'Limits kept and missed in the report (simulated results)' },
      { src: 'assets/img/jmeter-reloaded/ai-assistant.png', alt: 'AI assistant beside the editor' },
      { src: 'assets/img/jmeter-reloaded/plugin-thread-group.png', alt: 'Ultimate Thread Group plugin' }
    ],
    files: []
  },
  {
    id: 'lunch-tube', kind: 'app', name: 'Lunch Tube Tamil', kicker: 'Entertainment · Tamil',
    problem: 'Food is ready and you are still scrolling for something to watch?',
    solution: 'One tap picks a Tamil movie scene of 15 minutes or more from YouTube channels, so you can start eating.',
    desc: 'Picks a long Tamil movie-scene video for you, so you can stop scrolling and start eating. Open a random one in YouTube, or see it first and then decide.',
    cover: 'assets/img/lunch-tube.svg', coverAlt: 'Lunch Tube Tamil: stop scrolling, start eating',
    icon: 'assets/img/icon-lunch-tube.svg',
    extras: ['Android TV', 'தமிழ்'],
    features: [
      'Surprise me: one tap opens a random video in YouTube',
      'Show me one first: see the thumbnail, title and channel before you decide',
      'Filter by length (15–30, 30–60 or 60+ minutes), channel and country',
      'No repeats until you have been through the whole list',
      'The video list refreshes daily, and a saved copy works when the list cannot be downloaded',
      'The same app works on Android TV with a remote'
    ],
    note: 'Videos play in the YouTube app or your browser. The app does not host them.',
    shots: [
      { src: 'assets/img/lunch-tube/phone-home.jpg', alt: 'Lunch Tube Tamil home screen with Surprise me, Show me one first and filters' }
    ],
    files: [
      { platform: 'android', file: 'downloads/LunchTubeTamil.apk', version: '1.3.1', min: '8.0', size: '511 KB', sha256: '14da281dac6c76eae1a24b225276455edcf2df9fd901f60fea344070ebfc2d58' }
    ]
  },
  {
    id: 'suducut', kind: 'app', name: 'SuduCut', kicker: 'Video · Photo · Collage',
    problem: 'Need to edit a clip or photo without uploading it anywhere?',
    solution: 'Cut video, retouch photos and build collages entirely on your phone.',
    desc: 'A video, photo and collage editor that works on your phone. Trim and split clips, add text and effects, then export at the resolution and size you want.',
    cover: 'assets/img/suducut.svg', coverAlt: 'SuduCut: video, photo and collage editor',
    icon: 'assets/img/icon-suducut.svg',
    extras: ['Beta', 'Works offline'],
    features: [
      'Video timeline with split, undo and redo, and saved drafts',
      'Export with your choice of resolution, frame rate and a file size limit',
      'Photo crop, filters, adjustments, effects, text, stickers and frames',
      'Collages with adjustable layout, ratio, spacing and background',
      'No internet permission: your photos and videos stay on the phone'
    ],
    note: 'Early test build. A later release may not install over it, and uninstalling removes your drafts, so export anything you want to keep.',
    files: [
      { platform: 'android', file: 'downloads/SuduCut.apk', version: '0.6.0', min: '8.0', size: '24.9 MB', sha256: 'f0ee8c2124c6b96bbd314472abb1fb78c05e4e40942f29caea9128e2ed11facb' }
    ]
  },
  {
    id: 'sqftly', kind: 'app', name: 'Sqftly', kicker: 'Home building · India',
    problem: 'Planning a house and no idea what it will cost?',
    solution: 'Enter your plot, rooms and materials to get an itemised estimate for your city, then share it as a PDF.',
    desc: 'Estimate what a house will cost to build in India. Enter the plot, rooms and materials, get an itemised estimate and share it as a PDF quotation.',
    cover: 'assets/img/sqftly.svg', coverAlt: 'Sqftly: house construction cost estimator for India',
    icon: 'assets/img/icon-sqftly.svg',
    extras: ['Beta', 'Works offline'],
    features: [
      'Four short steps: plot, rooms, materials, estimate',
      'Built-in rates for 31 cities',
      'Tap any item to use your own dealer’s rate',
      'Share the estimate as a PDF quotation',
      'Light and dark looks'
    ],
    note: 'Beta. The built-in 2026 rates are planning estimates, not supplier quotes.',
    files: [
      { platform: 'android', file: 'downloads/Sqftly.apk', version: '1.0.0', min: '8.0', size: '1.3 MB', sha256: '0483a962cdce73710a05de018de6ae13cace87cd09fb71fd8b3298066e70962a' }
    ]
  },
  {
    id: 'travel-companion', kind: 'app', name: 'Travel Companion', kicker: 'Travel',
    problem: 'Trip details scattered across apps and chats?',
    solution: 'Keep plans, places and handy travel tools together in one app.',
    desc: 'Plans, places and handy tools for the road, kept together in one simple app you can rely on away from home.',
    art: { tint: 'travel', glyph: 'map' },
    files: [
      { platform: 'android', file: 'downloads/TravelCompanion.apk', version: '1.0.0', min: '8.0', size: '17.6 MB', sha256: '91f45f7a4b6d9b4ca173ed59b109ca56582d22e8bfbfe68e3cee79f86feb85a1' }
    ]
  },
  {
    id: 'dividend-tracker', kind: 'app', name: 'Dividend Tracker', kicker: 'Finance · NSE',
    problem: 'Losing track of which shares pay you, and when?',
    solution: 'See upcoming NSE dividends, month-by-month income and after-tax figures for your slab.',
    desc: 'Follow the dividends from your NSE stocks across the Indian financial year — upcoming payouts, month-by-month income and after-tax figures for your slab.',
    cover: 'assets/img/dividend-tracker.webp', coverAlt: 'Dividend Tracker home and holdings screens',
    icon: 'assets/img/icon-dividend-tracker.webp',
    extras: ['Live NSE data'],
    files: [
      { platform: 'android', file: 'downloads/DividendTracker.apk', version: '0.1.0', min: '7.0', size: '4.2 MB', sha256: '49b56d413e0c78b94a5319d5cd923c1cb517aedc534bc3d68823e38e8da7cacc' }
    ]
  },
  {
    id: 'info-wall', kind: 'app', name: 'Info Wall', kicker: 'Wall display · Live wallpaper',
    problem: 'An old phone or tablet lying in a drawer?',
    solution: 'Turn it into a wall display with the clock, weather, next rain, markets and Tamil headlines.',
    desc: 'Turns a spare Android phone, tablet or TV into an always-on wall display, with clock, weather, next rain, internet speed, markets and Tamil news headlines.',
    cover: 'assets/img/info-wall.svg', coverAlt: 'Info Wall clock display',
    icon: 'assets/img/icon-info-wall.png',
    extras: ['Android TV', 'Live wallpaper'],
    features: [
      'Drag and resize widgets, with separate portrait and landscape layouts',
      'Weather, next rain and Chennai lake levels',
      'Nifty, Sensex, gold and silver ticker, and scrolling Tamil headlines',
      'Live internet speed and data used today and this week',
      'Night mode, and use as the phone’s live wallpaper'
    ],
    files: [
      { platform: 'android', file: 'downloads/InfoWall.apk', version: '1.7', min: '5.0', size: '113 KB', sha256: 'b20cb721005409c0738c007213feb914b341df14bab6bfcb5a7eca3d1afc95c5' }
    ]
  },
  {
    id: 'old-nokia-widget', kind: 'app', name: 'Old Nokia Widget', kicker: 'Widgets · Retro',
    problem: 'Home screen feeling like everyone else’s?',
    solution: 'A widget in the monochrome LCD style of the classic Nokia phones.',
    desc: 'A nostalgic home-screen widget in the style of the classic Nokia phones — monochrome LCD look, chunky pixel type and all the old charm.',
    art: { tint: 'nokia', glyph: 'nokia' },
    extras: ['Home-screen widget'],
    files: [
      { platform: 'android', file: 'downloads/OldNokiaWidget.apk', version: '1.0', min: '8.0', size: '233 KB', sha256: '8844ae5b6530f6e7bac1b182e4b657e8a9a40ce84ff3dbc4332abe4bc787ac4f' }
    ]
  },

  {
    id: 'tn-rider', kind: 'soon', name: 'TN Rider', kicker: 'Driving',
    desc: 'Drive the hill roads of Tamil Nadu — Nilgiri hairpins, tea estates and roadside villages, in morning, night and monsoon rides.',
    cover: 'assets/img/tn-rider.webp', coverAlt: 'An orange hill-climb rally car from TN Rider',
    platforms: ['Windows']
  },
  {
    id: 'nilal-veerargal', kind: 'soon', name: 'Nilal Veerargal', kicker: 'Action',
    desc: 'A Tamil folk action game. Fight with umbrella, staff and whip through hand-painted temple towns and festival streets.',
    cover: 'assets/img/nilal-veerargal.webp', coverAlt: 'A painted temple-town festival street from Nilal Veerargal',
    platforms: ['Android']
  },
  {
    id: 'pigeon-planet', kind: 'soon', name: 'Pigeon Planet', kicker: 'Arcade · Comedy',
    desc: 'A jet crash-lands on an alien world, and the locals — some very angry pigeons — are not happy about it.',
    art: { tint: 'pigeon', glyph: 'bird' },
    platforms: ['Android']
  }
];

/* The first slide on the home page. */
window.SUDUMANN_FEATURED = 'mirattal-adi';
