# Carpe

> **YouTube Clip, Timestamp & A-B Loop Extension** — Save, bookmark, and loop exact YouTube moments directly inside the player. No video downloads, local-first storage, and optional Chrome Sync.

![Carpe frame-accurate clip trimmer inside the YouTube player](hero.png)

---

## Highlights

- **Frame-Accurate In-Player Trimming:** Detects the active video's frame rate (e.g., 24, 30, or 60 fps) via `requestVideoFrameCallback`, shows live `MM:SS:FF` timecodes right in YouTube's control bar, and lets you nudge exact start and end frames with keyboard shortcuts.
- **Exact Replay, Auto-Pause & A-B Loop:** Click any saved clip to jump straight to its start point. Clips handle pre-roll/mid-roll ads cleanly and auto-pause at the end—or toggle the in-player loop button (and global Playback setting) to A-B loop the active clip on repeat.
- **Zero Video Downloads:** Saves lightweight start/end timestamp ranges instead of video files, keeping clipping instant and your disk clean.
- **Local-First with Chrome Sync:** Clips are stored locally first (`chrome.storage.local` with unlimited local storage) and synced across your signed-in Chrome browsers via Chrome Sync (`chrome.storage.sync`, up to ~250 clips; can be toggled off anytime). Includes tombstone tracking, conflict resolution, and one-click cloud archiving when near quota limits.
- **JSON Backups & Markdown Notes:** Export your clip library as a full JSON backup (with restore) or clean Markdown notes with clickable timestamp links for Obsidian, Notion, or Logseq.
- **Private & Lightweight:** No analytics, no tracking, no external servers. Available in English and Turkish.

---

## Clip Library & Settings

![Carpe Clip Library grid view](replay.png)
![Carpe Settings view with Playback loop toggle, Chrome Sync, and JSON/Markdown export](settings.png)

---

## In-Player Controls & Shortcuts

- **Create Clip (Scissors icon):** Opens the trimmer on the YouTube timeline with live `MM:SS:FF` start/end timecodes, title input, **Save**, and **Cancel**.
- **Active Clip Controls:** Selecting a saved clip above the scrubber reveals **Edit**, **Delete** (with confirmation), and **A-B Loop** buttons in the player bar. Toggling A-B Loop updates the global Playback setting and immediately restarts playback if the clip is paused at its end.

### Trimmer Keyboard Shortcuts

When creating or editing a clip in the YouTube player, adjust the active start/end anchor directly from your keyboard:

| Shortcut                       | Action                  |
| :----------------------------- | :---------------------- |
| `,` / `.` or `Alt` + `←` / `→` | Nudge by **1 frame**    |
| `Shift` + `←` / `→`            | Nudge by **1 second**   |
| `←` / `→`                      | Nudge by **5 seconds**  |
| `J` / `L`                      | Nudge by **10 seconds** |
| `Enter`                        | Save clip               |
| `Esc`                          | Cancel editing          |

---

## Architecture Overview

Carpe follows Manifest V3 best practices and isolates responsibilities across decoupled components:

```
┌─────────────────────────────────────────────────────────┐
│                     YouTube Tab                         │
│  ┌───────────────────────┐   ┌───────────────────────┐  │
│  │   src/content.ts      │   │  src/player-bridge.ts │  │
│  │  (Isolated World)     │◄──┼─►│     (Main World)   │  │
│  │  • ClipPlaybackCtrl   │   │  • YouTube Player API │  │
│  │  • TimelineTrimmer    │   └───────────────────────┘  │
│  │  • FrameRateDetector  │                              │
│  │  • PlayerOverlayView  │                              │
│  └───────────┬───────────┘                              │
└──────────────┼──────────────────────────────────────────┘
               │ IPC (chrome.runtime.sendMessage)
               ▼
┌─────────────────────────────────────────────────────────┐
│                 Background Service Worker               │
│  ┌───────────────────────────────────────────────────┐  │
│  │  src/service-worker.ts                            │  │
│  │  • Single Authoritative Sync Host Coordinator     │  │
│  │  • Alarm-driven Retry & Quota Backoff             │  │
│  │  • Cross-Tab Pending Playback Handoff             │  │
│  └───────────────────────┬───────────────────────────┘  │
└──────────────────────────┼──────────────────────────────┘
                           │
       ┌───────────────────┴───────────────────┐
       ▼                                       ▼
┌─────────────────────────────┐ ┌─────────────────────────────┐
│    chrome.storage.local     │ │     chrome.storage.sync     │
│  • Primary Clip Vault       │ │  • Automatic Cloud Sync     │
│  • Tombstones & Settings    │ │  • Multi-Device Clip Sync   │
└─────────────────────────────┘ └─────────────────────────────┘
```

- **Player Bridge (`src/player-bridge.ts`):** Injected into YouTube's `MAIN` execution world to wake up player controls and inspect video status without exposing sensitive extension APIs.
- **Frame Rate Detector (`src/content/frameDetector.ts`):** Samples `requestVideoFrameCallback` presentation times (and re-samples on quality switches) to snap to the stream's exact frame duration.
- **Playback Controller (`src/content/clipPlaybackController.ts`):** Media-event state machine managing frame callbacks, seek correction limits, boundary auto-pause, and ad-module clearance.
- **Sync Engine (`src/storage/syncEngine.ts`):** Handles bidirectional merge, TOCTOU avoidance, differential tombstone pushing, and quota exhaustion fallback.

---

## Installation (Developer Mode)

### Prerequisites

- Node.js 20+ (tested on Node 22+)
- [pnpm](https://pnpm.io/) 9+

### Build from Source

1. Clone the repository:

   ```bash
   git clone https://github.com/ferhatwi/carpe.git
   cd carpe
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Build the extension:

   ```bash
   pnpm build
   ```

4. Load into Chrome:
   - Navigate to `chrome://extensions/`
   - Enable **Developer mode** (top-right toggle)
   - Click **Load unpacked**
   - Select the `carpe` repository folder

---

## Development

```bash
# Full verification (type-check, lint, formatting check, tests, and build)
pnpm check

# Build and package Chrome Web Store release zip into dist/
pnpm release

# Run test suite (Node.js native runner with type-stripping)
pnpm test

# Type-check TypeScript sources
pnpm type-check

# Lint codebase with ESLint
pnpm lint

# Format codebase with Prettier
pnpm format
```

> [!NOTE]
> **Source vs. Build Artifacts:** The git repository tracks only TypeScript (`.ts`) source files; no compiled JavaScript is committed to git. When you run `pnpm build` locally, `build.mjs` bundles TypeScript into `.js` files in-tree (`src/content.js`, `src/service-worker.js`, `library/library.js`, etc.) so Chrome can load the extension directly. These generated `.js` files are gitignored and recreated on every build—always edit `.ts` source files.

---

## Privacy

See [PRIVACY.md](PRIVACY.md) for our Privacy Policy (English & Türkçe).

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for coding standards, architecture rules, and testing guidelines.

---

## License

This project is licensed under the [GNU General Public License v3.0 or later](LICENSE).
