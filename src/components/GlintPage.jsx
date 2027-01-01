import React from 'react'
import GlintGuide from './GlintGuide'
import Downloads from './ui/Downloads'
import PageLink from './ui/PageLink'
import { apps } from '../data/apps'

const glint = apps.find((app) => app.name === 'Glint')

const steps = [
  ['Install Glint on your PC', 'It runs quietly in the system tray and opens from the edge of your screen.'],
  ['Connect your Cloudflare account', 'Sign in on Cloudflare’s own page and approve access. Glint sets up a small private server in your account, then gives the access back. A free account is enough.'],
  ['Scan the QR code with your phone', 'Open the link and add Glint to your Home Screen. It works on iPhone and Android, with nothing to install from an app store.'],
]

const facts = [
  ['Encrypted on your devices', 'Notes, links and files are encrypted before they leave your PC or phone. Only your paired devices have the key.'],
  ['Stored in your own account', 'Your items pass through your own Cloudflare account. They never reach me, and I can’t see them.'],
  ['Gone when you’re done', 'Marking an item done deletes it from your server. Anything left is deleted after 14 days.'],
]

export default function GlintPage({ navigate }) {
  return (
    <main className="work-page glint-page">
      <div className="glint-hero">
        <div>
          <img className="app-icon" src={glint.icon} alt="" width="88" height="88" />
          <h1>Glint</h1>
          <p className="lead">Send notes, links and files between your Windows PC and your phone. Private, free, and kept in your own Cloudflare account.</p>
          <Downloads app={glint} />
          <p className="app-help">Beta version {glint.version}. You’ll need {glint.requires}, an iPhone or Android phone, and a free Cloudflare account.</p>
        </div>
        <img className="glint-shot" src="/assets/glint-windows.png" width="570" height="1002" alt="Glint on Windows, with a box for sending to your phone and an inbox showing a file and a link" />
      </div>

      <section className="glint-section">
        <h2>How it works</h2>
        <ol className="glint-grid">
          {steps.map(([title, text], i) => (
            <li key={title} className="card glint-card"><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
        <a className="text-btn" href="#guide">Read the full setup guide <span>↓</span></a>
      </section>

      <section className="glint-section">
        <h2>Your data stays yours</h2>
        <div className="glint-grid">
          {facts.map(([title, text]) => <div key={title} className="card glint-card"><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>

      <section className="glint-section prose">
        <h2>Why it asks for Cloudflare access</h2>
        <p>Cloudflare will ask you to approve two permissions:</p>
        <ul>
          <li><strong>Account Settings, read:</strong> to find the account you want to use.</li>
          <li><strong>Workers, admin:</strong> to create your private server. Cloudflare has no narrower permission for creating one, so this covers every Worker in the account. Glint only changes the one named “glint”.</li>
        </ul>
        <p>Glint uses this access during setup and when you choose to update your server. It gives the access back afterwards and doesn’t save your sign-in.</p>
        <p>Glint is an independent app and isn’t made or endorsed by Cloudflare. Its source code is <a href="https://github.com/Minato-07/Glint" target="_blank" rel="noreferrer">public on GitHub</a>.</p>
      </section>

      <GlintGuide />

      <section className="glint-section prose">
        <h2>Help and privacy</h2>
        <p>Questions or problems? Email <a href="mailto:mdmusfiq.hasan@gmail.com">mdmusfiq.hasan@gmail.com</a>. Please don’t send your QR code or pairing link, because anyone who has it can read your items.</p>
        <p><PageLink to="/glint/privacy" navigate={navigate}>Read the privacy policy</PageLink></p>
      </section>
    </main>
  )
}
