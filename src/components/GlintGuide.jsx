import React from 'react'

const B = ({ children }) => <strong>{children}</strong>

// Button names must match the app.
const sections = [
  {
    id: 'install',
    title: 'Install Glint on your PC',
    steps: [
      <>Download the Glint installer from the top of this page and open it.</>,
      <>Windows may say it doesn’t recognise the app, because the installer isn’t signed yet. If you downloaded it from this page, choose <B>More info</B>, then <B>Run anyway</B>.</>,
      <>Keep <B>Start Glint when I sign in to Windows</B> ticked if you want Glint always ready, then finish the installer and open Glint.</>,
    ],
  },
  {
    id: 'cloudflare',
    title: 'Connect your Cloudflare account',
    intro: 'Glint keeps your items on a small private server in your own Cloudflare account. The free plan is enough, and you only do this once.',
    steps: [
      <>If you don’t have an account, choose <B>Create a free Cloudflare account</B> in Glint. Confirm your email address, then come back.</>,
      <>Choose <B>Connect Cloudflare</B>. Your browser opens Cloudflare’s own sign-in page.</>,
      <>Sign in, check that the request is from Glint, and approve it.</>,
      <>Go back to Glint and wait for it to finish. A new web address can take a few minutes to start working.</>,
      <>When the QR code appears, you’re ready to pair your phone.</>,
    ],
  },
  {
    id: 'iphone',
    title: 'Pair an iPhone',
    steps: [
      <>Scan the QR code with the Camera app and open the link in Safari.</>,
      <>In Glint, tap <B>Copy pairing link</B>.</>,
      <>Tap Safari’s <B>Share</B> button, then <B>Add to Home Screen</B>, then <B>Add</B>.</>,
      <>Open Glint from its new icon. If it asks for a pairing link, paste the one you copied and tap <B>Connect</B>.</>,
      <>Open Settings in Glint (the sliders button), tap <B>Enable notifications</B> and allow them. <B>Test notification</B> checks that they arrive.</>,
    ],
  },
  {
    id: 'android',
    title: 'Pair an Android phone',
    steps: [
      <>Scan the QR code with your camera and open the link in Chrome.</>,
      <>Open the browser menu and choose <B>Install app</B> or <B>Add to Home screen</B>.</>,
      <>Open Glint from its new icon. If it asks for a pairing link, choose <B>Copy link</B> under the QR code on your PC and get it to your phone privately.</>,
      <>Open Settings in Glint (the sliders button), tap <B>Enable notifications</B> and allow them.</>,
    ],
    note: 'The widget and Share Sheet steps below are for iPhone only.',
  },
  {
    id: 'use',
    title: 'Send and receive',
    points: [
      <><B>Open Glint on your PC:</B> rest your pointer against the edge of the screen, or double-click Glint’s icon near the clock. Press <B>Esc</B> to hide it.</>,
      <><B>PC to phone:</B> write a note, paste a link, or drop in a file, then choose <B>Send to phone</B>.</>,
      <><B>Quick Send:</B> select text in most Windows apps and press <B>Ctrl + Shift + G</B> to send it straight to your phone.</>,
      <><B>Phone to PC:</B> write a note or tap <B>Attach</B>, then tap <B>Send to laptop</B>.</>,
      <><B>Finished with an item?</B> Choose <B>Done</B> to delete it from both inboxes. Save any file you want to keep first.</>,
      <><B>Limits:</B> one file at a time, up to 16 MB each. Glint holds up to 100 items or 100 MB, and deletes anything left after 14 days.</>,
      <><B>Change settings:</B> right-click Glint’s icon near the clock to choose the screen edge, monitor, message previews, reminders, update checks and whether Glint starts with Windows.</>,
    ],
  },
  {
    id: 'scriptable',
    title: 'Set up Scriptable on iPhone',
    intro: 'Scriptable is a free app made by someone else. Glint uses it to add a widget, and to let you send from the Share menu in other apps. You don’t need to write any code, and you can set up either one or both.',
    steps: [
      <>Install <a href="https://apps.apple.com/us/app/scriptable/id1405459188" target="_blank" rel="noreferrer">Scriptable from the App Store</a>.</>,
      <>Open Glint from your Home Screen, then open Settings (the sliders button) and find <B>Widget and Share Sheet</B>.</>,
    ],
    note: 'Keep both scripts private. They contain your pairing key, so anyone who has one can open your inbox. Scriptable may also store them in your iCloud Drive.',
  },
  {
    id: 'widget',
    title: 'Add the iPhone widget',
    steps: [
      <>In Glint’s Settings, tap <B>Copy widget script</B>.</>,
      <>In Scriptable, tap <B>+</B>, paste the code and name the script <B>Glint</B>.</>,
      <>Run it once with the play button. If Scriptable asks to connect to your Glint address, allow it. You should see a preview of the widget.</>,
      <><B>Home Screen:</B> touch and hold an empty area, tap <B>Edit</B>, then <B>Add Widget</B>. Choose <B>Scriptable</B> and a size.</>,
      <><B>Lock Screen:</B> touch and hold the Lock Screen, tap <B>Customize</B>, tap the area under the clock and choose <B>Scriptable</B>.</>,
      <>Edit the new widget and set <B>Script</B> to <B>Glint</B>.</>,
      <>To show your messages on the widget, type <B>preview</B> as its <B>Parameter</B>. Leave it blank to show only how many items are waiting.</>,
    ],
    note: 'iOS decides when widgets refresh, so a new item can take a while to appear. With previews on, anyone who can see the widget can read them.',
  },
  {
    id: 'share-sheet',
    title: 'Send from any iPhone app',
    steps: [
      <>In Glint’s Settings, tap <B>Copy Share Sheet script</B>.</>,
      <>In Scriptable, tap <B>+</B>, paste the code and name the script <B>Send to Glint</B>. Keep it separate from the widget script.</>,
      <>Open that script’s settings, tap <B>Share Sheet Inputs</B> and turn on <B>Text</B>, <B>URLs</B>, <B>Images</B> and <B>File URLs</B>.</>,
      <>In another app, tap <B>Share</B>, choose <B>Scriptable</B>, then <B>Send to Glint</B>. If you don’t see Scriptable, look under <B>More</B>.</>,
      <>Wait for <B>Sent to laptop</B>. The item is now in Glint on your PC.</>,
    ],
    note: 'Share one photo or file at a time. Shared photos are converted to JPEG. To send the original, use Attach in Glint. If a large file fails, turn on Always Run in App in the script’s settings.',
  },
  {
    id: 'update',
    title: 'Update, reset or remove Glint',
    points: [
      <><B>Update the app:</B> Glint tells you when a new version is available. Download the newest installer from this page and run it. Your pairing stays.</>,
      <><B>Update your server:</B> if <B>Update server</B> appears when you right-click Glint’s icon near the clock, choose it and approve it in Cloudflare. Then close and reopen Glint on your phone.</>,
      <><B>Lost a phone or shared your link by mistake?</B> Right-click Glint’s icon, choose <B>Phone pairing</B>, then <B>Reset pairing</B>. This deletes everything waiting in Glint and disconnects every phone. Pair again with the new QR code, and copy both Scriptable scripts again.</>,
      <><B>Remove Glint:</B> uninstall it in Windows Settings, then delete the Worker named “glint” in your Cloudflare dashboard. On your phone, delete the Glint icon and any Scriptable scripts.</>,
    ],
  },
  {
    id: 'problems',
    title: 'Fix a problem',
    points: [
      <><B>The QR code link doesn’t open:</B> a new web address can take a few minutes. Wait, then scan it again.</>,
      <><B>Cloudflare already has a Worker named “glint”:</B> Glint won’t replace something it didn’t make. Rename or remove that Worker, then try again.</>,
      <><B>No notifications on iPhone:</B> open Glint from its Home Screen icon, not in Safari, then tap <B>Enable notifications</B> again.</>,
      <><B>No Widget and Share Sheet section:</B> it only appears on iPhone and iPad. Update your server from your PC, then close and reopen Glint on your phone.</>,
      <><B>The widget says Offline:</B> check your connection and run the script in Scriptable. If you’ve reset pairing, copy the script again.</>,
      <><B>“Inbox full”:</B> mark some items done, then send again.</>,
      <><B>Ctrl + Shift + G does nothing:</B> another app may be using that shortcut. Right-click Glint’s icon and check <B>Quick Send</B>.</>,
    ],
  },
]

export default function GlintGuide() {
  return (
    <section className="glint-section" id="guide">
      <h2>Setup guide</h2>
      <nav className="guide-nav" aria-label="Setup guide">
        {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
      </nav>

      {sections.map(({ id, title, intro, steps, points, note }) => (
        <section key={id} id={id} className="guide-part">
          <h3>{title}</h3>
          <div className="prose">
            {intro && <p>{intro}</p>}
            {steps && <ol>{steps.map((step, i) => <li key={i}>{step}</li>)}</ol>}
            {points && <ul>{points.map((point, i) => <li key={i}>{point}</li>)}</ul>}
            {note && <p className="guide-note">{note}</p>}
          </div>
        </section>
      ))}
    </section>
  )
}
