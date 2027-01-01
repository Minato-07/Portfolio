/*
  Apps people can download from the site. To release one, add a download to it:

  {
    name: 'My App',
    desc: 'One or two sentences about what it does.',
    icon: '/assets/my-app-icon.png',   // optional, square image in public/assets
    version: '1.0.0',                  // optional
    updated: 'January 2027',           // optional
    requires: 'Android 7 or newer',    // optional
    page: '/my-app',                   // optional, a page on this site (add it in App.jsx)
    downloads: [
      {
        platform: 'Android',           // text on the button
        size: '24 MB',                 // optional
        url: 'https://github.com/USER/REPO/releases/latest/download/my-app.apk',
      },
    ],
  }

  Host the files on GitHub Releases rather than in this repository: app files
  are large, and the "latest/download" link above always serves the newest one
  as long as the file name stays the same.

  An app with an empty downloads list shows "Coming soon".
*/
export const apps = [
  {
    name: 'Glint',
    desc: 'Send notes, links and files between your Windows PC and your phone. Encrypted, and kept in your own free Cloudflare account.',
    icon: '/assets/glint-icon.png',
    requires: 'Windows 11',
    page: '/glint',
    // Installed copies of Glint use this version to offer updates, so change it only
    // after the new installer is on GitHub Releases.
    version: '0.4.0',
    updated: 'January 2027',
    downloads: [
      {
        platform: 'Download for Windows',
        size: '2.3 MB',
        url: 'https://github.com/Minato-07/Glint/releases/latest/download/GlintSetup.exe',
      },
    ],
  },
  {
    name: 'RUETMart',
    desc: 'A marketplace for the RUET community, with student listings and real-time chat between buyers and sellers.',
    downloads: [],
  },
]
