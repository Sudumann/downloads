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
  Keep every id lowercase letters, numbers and hyphens only (it is also the key in the reviews database).
*/
window.SUDUMANN_CATALOG = [
  {
    id: 'mirattal-adi', kind: 'game', name: 'Mirattal Adi', kicker: 'Action · 1–2 players',
    desc: 'Two kitten knights defend their school against an endless undead horde, with a boss every fifth night. Local co-op on one keyboard, fully playable in English and தமிழ்.',
    cover: 'assets/img/mirattal-adi.webp', coverAlt: 'Mirattal Adi title screen with the two kitten knights, Peace and Terror',
    icon: 'assets/img/icon-mirattal-adi.webp',
    files: [
      { platform: 'android', file: 'downloads/MirattalAdi.apk', version: '1.0', min: '7.0', size: '734 KB', sha256: '4472aff02f285cfc6ea70135c89cb8ab937559c8a03abe1735dc2090ec47bc2a' },
      { platform: 'windows', file: '' }
    ]
  },
  {
    id: 'og-flac', kind: 'game', name: 'OG Flac', kicker: 'Arcade',
    desc: 'An old-school arcade game built for quick, satisfying sessions. Simple to pick up, hard to put down.',
    art: { tint: 'flac', glyph: 'pad' },
    files: [
      { platform: 'android', file: 'downloads/OGFlac.apk', version: '1.6.0', min: '7.0', size: '6.7 MB', sha256: '9a027441ad1b8d3d604287165b256be0a4a4149909ccbb3486dc94e905ba4194' },
      { platform: 'windows', file: 'downloads/OGFlac-Setup.exe', version: '1.1.0', size: '46.8 MB', sha256: '2d89d08b1813703f6bde2ab986b070a48f06d9ed339a1f8aae0dab08d16c853c' }
    ]
  },
  {
    id: 'neon-flytron', kind: 'game', name: 'Neon Flytron', kicker: 'Arcade · Survival',
    desc: 'Steer a neon spacecraft through drones, mines and a collapsing shockwave ring. Grab reactor cells, stay in the clear and beat your best time. Plays offline, asks for no permissions.',
    cover: 'assets/img/neon-flytron.webp', coverAlt: 'Neon Flytron — endless space survival',
    icon: 'assets/img/icon-neon-flytron.webp',
    files: [
      { platform: 'android', file: 'downloads/NeonFlytron.apk', version: '1.0.2', min: '8.0', size: '890 KB', sha256: 'ecb5df25a51ea6a230aa51f792d0d57a90d44991e2135f2ac086d242450d01c9' }
    ]
  },

  {
    id: 'travel-companion', kind: 'app', name: 'Travel Companion', kicker: 'Travel',
    desc: 'Plans, places and handy tools for the road, kept together in one simple app you can rely on away from home.',
    art: { tint: 'travel', glyph: 'map' },
    files: [
      { platform: 'android', file: 'downloads/TravelCompanion.apk', version: '1.0.0', min: '8.0', size: '17.6 MB', sha256: '91f45f7a4b6d9b4ca173ed59b109ca56582d22e8bfbfe68e3cee79f86feb85a1' }
    ]
  },
  {
    id: 'dividend-tracker', kind: 'app', name: 'Dividend Tracker', kicker: 'Finance · NSE',
    desc: 'Follow the dividends from your NSE stocks across the Indian financial year — upcoming payouts, month-by-month income and after-tax figures for your slab.',
    cover: 'assets/img/dividend-tracker.webp', coverAlt: 'Dividend Tracker home and holdings screens',
    icon: 'assets/img/icon-dividend-tracker.webp',
    extras: ['Live NSE data'],
    files: [
      { platform: 'android', file: 'downloads/DividendTracker.apk', version: '0.1.0', min: '7.0', size: '4.2 MB', sha256: '49b56d413e0c78b94a5319d5cd923c1cb517aedc534bc3d68823e38e8da7cacc' }
    ]
  },
  {
    id: 'info-wall', kind: 'app', name: 'Info Wall', kicker: 'Widgets · Productivity',
    desc: 'Turn your home screen into a clean wall of the information you check most, readable at a glance.',
    art: { tint: 'wall', glyph: 'wall' },
    extras: ['Home-screen widget'],
    files: [
      { platform: 'android', file: 'downloads/InfoWall.apk', version: '1.4', min: '5.0', size: '97 KB', sha256: '230815681eabeaa550c6b7325215785b19e3f8aea7db7faf920a55ffac9a8cd0' }
    ]
  },
  {
    id: 'old-nokia-widget', kind: 'app', name: 'Old Nokia Widget', kicker: 'Widgets · Retro',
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

/* The app shown big on the home page. */
window.SUDUMANN_FEATURED = 'mirattal-adi';
