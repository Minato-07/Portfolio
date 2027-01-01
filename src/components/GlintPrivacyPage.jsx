import React from 'react'
import PageLink from './ui/PageLink'

// Keep this in step with what the app does. Change the date when the text changes.
export default function GlintPrivacyPage({ navigate }) {
  return (
    <main className="work-page glint-page prose">
      <p className="eyebrow">Last updated 2 January 2027</p>
      <h1>Glint privacy policy</h1>
      <p className="lead">Glint is made by Musfiq Hasan. I don’t run a server that receives your notes, links or files, and the app has no ads, analytics or tracking.</p>

      <h2>Where your items go</h2>
      <p>Glint sends items between your devices through a small server in your own Cloudflare account. Notes, links, files, file names and notification previews are encrypted on your device first. The key is shared through the QR code or pairing link and isn’t sent to the server.</p>
      <p>The server can still see some details: when an item was sent, its size and direction, how many items are waiting, your devices’ IP addresses, and the address used to send notifications to your phone. This is in your Cloudflare account, and I have no access to it. Cloudflare handles it under <a href="https://www.cloudflare.com/privacypolicy/">its own privacy policy</a>.</p>

      <h2>Your Cloudflare sign-in</h2>
      <p>You sign in on Cloudflare’s website, so Glint never sees your password. Cloudflare gives the app on your PC temporary access, which it uses to read your list of accounts and to install or update your server. Glint then asks Cloudflare to cancel that access, and doesn’t save it. None of this is sent to me.</p>

      <h2>Notifications</h2>
      <p>If you turn on phone notifications, they are delivered by your browser’s or phone’s notification service, such as Apple’s or Google’s. The preview text is encrypted, and you can turn previews off in Glint’s settings.</p>

      <h2>Checking for updates</h2>
      <p>About once a day, Glint on your PC reads the newest version number from this website. It sends nothing about you or your items, but this site’s host, Vercel, receives your IP address, as it does when you visit. Glint never installs anything by itself. You can turn this off with <strong>Check for updates</strong> in Glint’s menu.</p>

      <h2>What stays on your devices</h2>
      <p>Your PC keeps the pairing key in a file protected by your Windows account. Your phone keeps it in the browser’s storage for Glint. Anyone who can use your unlocked phone, or who has your pairing link, can read your items.</p>
      <p>On iPhone, you can choose to copy a widget script and a Share Sheet script into the Scriptable app. Both contain your pairing key, and Scriptable may store scripts in your iCloud Drive. They connect only to your own Glint server. If you turn on widget previews, anyone who can see the widget can read them.</p>

      <h2>How long items are kept</h2>
      <p>Marking an item done deletes it from your server. Anything left is deleted after 14 days. Files you save to a device stay there until you delete them.</p>

      <h2>Deleting everything</h2>
      <ul>
        <li><strong>Reset pairing</strong> in the Windows app erases your items from the server and disconnects your phone.</li>
        <li>Uninstalling the Windows app doesn’t remove the server. To remove it, delete the Worker named “glint” in your Cloudflare dashboard.</li>
        <li>On your phone, disconnect in Glint’s settings, then remove it from your Home Screen. If you added the Scriptable scripts, delete those too.</li>
      </ul>

      <h2>This website</h2>
      <p>This site is hosted by Vercel and loads its fonts from Google, so both receive your IP address and basic browser details when you visit. The Glint installer is downloaded from GitHub, which receives the same details. If you email me, I’ll use your message only to reply and help you.</p>

      <h2>Changes and contact</h2>
      <p>If this policy changes, I’ll update this page and the date at the top. For any questions, email <a href="mailto:mdmusfiq.hasan@gmail.com">mdmusfiq.hasan@gmail.com</a>.</p>
      <p><PageLink to="/glint" navigate={navigate}>Back to Glint</PageLink></p>
    </main>
  )
}
