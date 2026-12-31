---
sidebar_position: 2
description: Download and install MACE on macOS. Simple drag-and-drop installation with no dependencies required.
title: "Installation"
hide_title: true
---
<head>
  <title>Install MACE on macOS</title>
  <meta property="og:title" content="Install MACE on macOS" />
</head>


<div className="doc-hero">
  <h1 className="doc-hero__title">Installation</h1>
  <div className="doc-hero__body">
    <div className="doc-hero__figure">
      <img
        src="/img/mascots/install-astronaut.webp"
        alt="MACE mascot in an astronaut suit, ready for launch"
        className="doc-hero__mascot"
        width="440"
        height="440"
      />
    </div>
    <div className="doc-hero__text">
      <p className="doc-hero__lead">One self-contained <code>.app</code>. Nothing else to install.</p>
      <p className="doc-hero__sub">One native macOS application, with no installer to run and nothing else to set up.</p>
    </div>
  </div>
</div>

<div className="icon-table-centered">
<table className="icon-table">
  <tr><td>📦</td><td><strong>Self-contained <code>.app</code></strong> with everything bundled inside</td></tr>
  <tr><td>⚡</td><td><strong>Native macOS app</strong> built in Swift</td></tr>
  <tr><td>🔏</td><td><strong>Signed release builds</strong> with no Gatekeeper workarounds needed</td></tr>
  <tr><td>✅</td><td><strong>Free to use</strong></td></tr>
</table>
</div>

<h3 style={{textAlign: 'center'}}>Requirements</h3>

<div className="icon-table-centered">
<table className="icon-table">
  <tr><td>💻</td><td><strong>macOS 14 (Sonoma)</strong> or later</td></tr>
  <tr><td>🖥️</td><td><strong>Apple Silicon</strong> or <strong>Intel</strong> Mac</td></tr>
  <tr><td>🔐</td><td><strong>Admin access</strong> only needed for audits, and for updates when the app folder isn't writable by your account</td></tr>
</table>
</div>

<p style={{textAlign: 'center', marginTop: '1.5rem'}}>
<a href="https://github.com/MACE-App/MACE/releases/latest" class="button button--primary button--lg">Download MACE</a>
</p>

---

## Quick Start

Since MACE is just an app bundle, there's no single right way to install it. Drag it into place yourself, push it out with Installomator, or pull it down with Homebrew:

<table className="icon-table">
  <tr><td>💿</td><td><strong><a href="#manual-install-preferred">Manual</a></strong> <em>(preferred)</em>: drag and drop the <code>.dmg</code>, works for everyone</td></tr>
  <tr><td>🚀</td><td><strong><a href="#installomator-fleet-deployments">Installomator</a></strong>: great for MDM and fleet deployments</td></tr>
  <tr><td>🍺</td><td><strong><a href="#homebrew-command-line">Homebrew</a></strong>: for the <code>brew</code> crowd</td></tr>
</table>

:::note[Stable releases only]
Homebrew and Installomator always install the latest **stable** release. Beta and pre-release builds aren't published to these channels. To try a beta, either download the pre-release <code>.dmg</code> directly from [GitHub Releases](https://github.com/MACE-App/MACE/releases), or install MACE and switch to the [beta release channel](#release-channels) so it updates itself to pre-release builds.
:::

## Installation Methods

### Manual Install (Preferred)

The simplest option, and what we'd suggest for most people.

<table className="icon-table">
  <tr><td>1️⃣</td><td><strong>Download</strong> the latest <code>.dmg</code> from <a href="https://github.com/mace-app/mace/releases">GitHub Releases</a></td></tr>
  <tr><td>2️⃣</td><td><strong>Open</strong> the downloaded <code>.dmg</code> file</td></tr>
  <tr><td>3️⃣</td><td><strong>Drag</strong> MACE into your <strong>Applications</strong> folder</td></tr>
</table>

<div className="install-drag-visual">
  <div className="drag-item">
    <img src="/img/app-icon.webp" alt="MACE" className="app-icon" />
    <svg className="cursor-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4L10.5 20L12.5 13.5L19 11.5L4 4Z" fill="#ffffff" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
  <div className="drag-arrow">
    <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  </div>
  <div className="folder-icon">
    <div className="folder-glow"></div>
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="folderBack" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6BB9F0"/>
          <stop offset="100%" stopColor="#1E90FF"/>
        </linearGradient>
        <linearGradient id="folderFront" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5DADE2"/>
          <stop offset="100%" stopColor="#2E86DE"/>
        </linearGradient>
        <linearGradient id="folderTab" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#85C1E9"/>
          <stop offset="100%" stopColor="#3498DB"/>
        </linearGradient>
      </defs>
      <path d="M4 16 L4 52 Q4 56 8 56 L56 56 Q60 56 60 52 L60 20 Q60 16 56 16 L30 16 L26 10 Q24 8 22 8 L8 8 Q4 8 4 12 Z" fill="url(#folderBack)"/>
      <path d="M4 24 L4 52 Q4 56 8 56 L56 56 Q60 56 60 52 L60 24 Q60 20 56 20 L8 20 Q4 20 4 24 Z" fill="url(#folderFront)"/>
      <path d="M4 12 Q4 8 8 8 L22 8 Q24 8 26 10 L30 16 L8 16 Q4 16 4 12 Z" fill="url(#folderTab)"/>
    </svg>
    <span>Applications</span>
  </div>
</div>

<table className="icon-table">
  <tr><td>4️⃣</td><td><strong>Launch</strong> MACE from your Applications folder</td></tr>
  <tr><td>5️⃣</td><td><strong>Clean up</strong> by ejecting the disk image and deleting the <code>.dmg</code></td></tr>
</table>

That's it! You're ready to start building your first compliance baseline.

### Installomator (Fleet Deployments)

Deploying to more than one Mac? MACE has an [Installomator](https://github.com/Installomator/Installomator) label, so a single command does the job:

```bash
sudo ./Installomator.sh mace
```

Installomator must run as root. The label verifies MACE's Team ID (`7U624389H9`), pulls the latest signed `.dmg` directly from [GitHub Releases](https://github.com/MACE-App/MACE/releases) and installs MACE into `/Applications`, so it's easy to wrap in a policy or package for Jamf Pro, Munki, Intune, or any MDM.

### Homebrew (Command Line)

If you'd rather stay in the terminal, MACE has a [Homebrew cask](https://formulae.brew.sh/cask/mace):

```bash
brew install --cask mace
```

Upgrade or remove it later with:

```bash
brew upgrade --cask mace
brew uninstall --cask mace
```

## Take the Tour

New to mSCP or MACE? The first time MACE opens on a Mac, a small **New to M.A.C.E.?** bubble offers a guided tour. Take it, or skip it with Not Now, Esc, or a click anywhere else, and it won't appear again. The tour is always available from **Help › Take the Tour**.

<table className="icon-table">
  <tr><td>🗺️</td><td><strong>Eight chapters</strong> — Main Menu, Creating a Project, Compliance Builder, Build, Audit, Documentation, Compare Baselines, and Rule Builder. The tour opens on a trail map where each chapter is a stop, so you can take the whole trail or jump straight to the part you need</td></tr>
  <tr><td>🔦</td><td><strong>Step by step</strong> — Each step highlights the part of the screen it's talking about, with a short card explaining what it does and why it matters. Use the arrow keys to move, Esc to close, and click any stop on a card's progress trail to jump to that step</td></tr>
  <tr><td>✅</td><td><strong>Remembers your progress</strong> — Finished chapters get a checkmark on the trail map, and Resume picks up where you left off. Reset Progress clears both</td></tr>
  <tr><td>🧪</td><td><strong>Safe to explore</strong> — The tour runs in a sample macOS CIS Level 2 project, the Audit chapter shows sample results so nothing runs on your Mac, and Compare Baselines walks through CIS Level 2 vs Level 1 without changing your saved picks. If you have your own project open, it's saved and reopened when the tour ends</td></tr>
</table>

## Automatic Updating

MACE keeps itself up to date. As long as the Mac can reach GitHub, it checks for a newer version on its own, no matter how you installed it.

<table className="icon-table">
  <tr><td>🔄</td><td><strong>Automatic checks</strong> on every launch, while <strong>Check for Updates on Launch</strong> is on in Settings</td></tr>
  <tr><td>🌐</td><td><strong>Just needs a network connection</strong> to GitHub to see if a new version is available</td></tr>
  <tr><td>🔔</td><td><strong>Manual check</strong> anytime via <strong>Check for Updates</strong></td></tr>
  <tr><td>📋</td><td><strong>Release notes</strong> show what's new in each update; the full changelog lives on <a href="https://github.com/mace-app/mace/releases">GitHub Releases</a></td></tr>
  <tr><td>⬇️</td><td><strong>One click</strong> to download and install. MACE verifies the download's code signature, then quits and relaunches</td></tr>
</table>

<div className="themed-image">
  <img src="/img/screenshots/update-light.webp" alt="MACE Update Available" className="img-light" />
  <img src="/img/screenshots/update-dark.webp" alt="MACE Update Available" className="img-dark" />
</div>

:::tip
If the app or its folder isn't writable by your account, MACE asks for admin credentials with two choices: **Install Helper & Update** keeps a small update helper so you're never asked again, and **Update This Time Only** does a one-off install. You can remove the helper later under **Settings → Advanced → Privileged Helpers**. Older versions may not support automatic updates; download the latest version from [GitHub Releases](https://github.com/mace-app/mace/releases) to enable this feature.
:::

### Release Channels

Out of the box, MACE only updates to **stable** releases. If you'd rather run pre-release builds, switch the channel:

<table className="icon-table">
  <tr><td>⚙️</td><td>Open <strong>MACE ▸ App Settings… → Updates</strong></td></tr>
  <tr><td>🧪</td><td>Set <strong>Release Channel</strong> to <strong>Beta</strong></td></tr>
</table>

From then on MACE picks up beta and pre-release versions automatically, exactly the way it handles stable ones. Switch back to **Stable** whenever you want to go back to release builds only.

## Uninstalling

### Built-in Uninstaller (Recommended)

MACE ships with an uninstaller script inside the app bundle. It lists everything it will remove, asks for confirmation, and only prompts for an admin password if the privileged helpers are installed:

```bash
/Applications/MACE.app/Contents/Resources/uninstaller.sh
```

<table className="icon-table">
  <tr><td>👀</td><td><code>--dry-run</code> — list what would be removed without removing anything</td></tr>
  <tr><td>✅</td><td><code>--yes</code> — skip the confirmation prompt</td></tr>
  <tr><td>♻️</td><td><code>--keep-app</code> — reset MACE by removing all data but leaving the app in place</td></tr>
</table>

Your compliance project folders are **never touched** — they live wherever you saved them and are treated as user documents.

### Manual Removal

If you prefer to remove MACE by hand (or already dragged the app to Trash), here is everything the app creates:

**1. Quit MACE**, then drag <code>MACE.app</code> from **Applications** to Trash. If you installed via Homebrew, run <code>brew uninstall --cask mace</code> instead — but note that Homebrew only removes the app bundle, so the steps below still apply.

**2. Remove application data and preferences** from your home Library folder:

```bash
rm -rf ~/Library/Application\ Support/MACE
rm -f  ~/Library/Preferences/com.mace.app.plist
rm -rf ~/Library/Caches/com.mace.app
rm -rf ~/Library/HTTPStorages/com.mace.app
rm -f  ~/Library/HTTPStorages/com.mace.app.binarycookies
rm -rf ~/Library/WebKit/com.mace.app
rm -rf ~/Library/Saved\ Application\ State/com.mace.app.savedState
rm -rf ~/Library/Containers/com.mace.app
rm -rf ~/Library/Application\ Scripts/com.mace.app
rm -f  ~/Library/Cookies/com.mace.app.binarycookies
```

**3. Remove the privileged helpers** (only present if you ran audits or updates that required admin rights). Unload the daemons first, then delete their files:

```bash
sudo launchctl bootout system/com.mace.helper
sudo launchctl bootout system/com.mace.updater
sudo rm -rf /Library/PrivilegedHelperTools/com.mace.helper \
            /Library/PrivilegedHelperTools/com.mace.updater \
            /Library/LaunchDaemons/com.mace.helper.plist \
            /Library/LaunchDaemons/com.mace.updater.plist \
            "/Library/Application Support/MACE"
```

**4. Clear cached preferences** — macOS caches preferences in memory, so deleting the plist alone isn't enough:

```bash
defaults delete com.mace.app
killall cfprefsd
```

### Project Files

<table className="icon-table">
  <tr><td>📁</td><td>Your compliance project folders are <strong>not</strong> removed by any of the steps above — delete them (or just the <code>.mace</code> file inside) only if you no longer want them</td></tr>
  <tr><td>💾</td><td>Keep the <code>MSCP_Project_Files</code> folder if you want to preserve your mSCP project</td></tr>
</table>

## Need Help?

<table className="icon-table">
  <tr><td>🐛</td><td>Check <a href="https://github.com/mace-app/mace/issues">GitHub Issues</a> for known issues and feature requests</td></tr>
  <tr><td>💬</td><td>Join the <a href="https://github.com/mace-app/mace/discussions">GitHub Discussions</a> for questions and help</td></tr>
</table>

