# Nightgarden

A calm, dark night-ritual planner. Other planners are for mornings; this one is for nights. It tracks your tasks, habits, streaks, water, sleep and notes, keeps your monthly budget and reading list, and a small garden grows as you check off your habits. A star field, a slow aurora and the moon sit behind the cards. No account. No cloud. Your data stays here.

**Live app:** https://another-planner-wwa7k2.freebuff.site

> The web address still contains the first project name (`another-planner-wwa7k2`). That is only the host name. The app itself is Nightgarden.

| Today (440 px) | Week (440 px) | Life (440 px) | Settings (440 px) |
| --- | --- | --- | --- |
| ![Today tab](screenshots/today-440.png) | ![Week tab](screenshots/week-440.png) | ![Life tab](screenshots/life-440.png) | ![Settings tab](screenshots/settings-440.png) |

---

## What the app does

Nightgarden is one page with seven tabs.

| Tab | What it shows |
| --- | --- |
| **Today** | Your day at a glance and your night ritual. This is the main workspace. The first screen shows the privacy promise: "No account. No cloud. Your data stays here." |
| **Week** | Stats for the last 7 days: habit check-ins, habit rate, sleep average, open items, a 7-day rhythm board and a short insight. |
| **2027** | The year ahead: three big goals and twelve monthly chapters, each with a theme and a small plan. |
| **Maps** | A goal map with one "North Star" in the center and four branches (health, work, home and money, people and adventure). Each branch shows progress and three small goals. |
| **Life** | A monthly budget and a reading list, side by side. |
| **Notes** | A quick note box and a list of saved notes with date and tag. You can delete a note. |
| **Settings** | Your own content editor. Set the water goal, choose the Effects mode (Full or Calm), manage habits (add, rename, delete any habit), edit note tags, and add, edit or delete schedule events, streaks, year goals, monthly chapters, goal-map branches and Life Admin items. |

### Today tab, card by card

- **Date header** - the real local date, the day number of the year, days left, a round progress ring and a bar for the year. It also shows the privacy line "No account. No cloud. Your data stays here." The same line sits under the app name. Use the arrows or the date picker to look at another day. Future days are blocked.
- **Close the day** - the night ritual, with five short steps: tick your habits, log water, log your sleep, write one line about today, and set tomorrow's first task. Each done step gets a check mark and the card counts them (for example "2 of 5 done"). When all are done the card says "Day closed. Sleep well." The one line is the same day note as in Today's Plan. Tomorrow's first task is saved as the first task of the next day, so it is waiting at the top of Today's Plan tomorrow. On past days the card is read only and has no tomorrow step.
- **Up Next** - a small demo schedule for the day, with the next event marked.
- **Today's Plan** - your task list for the day. You can add a task, tick it off, delete it, and write a short line note for the day.
- **Life Admin** - a longer to-do list with due labels (for example "This week"). Items stay until you tick them off.
- **Water** - a glass that fills as you log cups. The goal is 8 cups by default and you can change it in Settings (1 to 16). Use plus and minus.
- **Sleep** - hours slept for the night, with plus and minus, and a small bar chart of the last 7 nights.
- **Your Garden** - one plant for each habit. An unchecked habit is a small sprout. A checked habit grows into a flower. Click or tap a plant to check or uncheck its habit.
- **Habits** - the habit list with a 7-day dot row for each habit, a 7-day rate and an "Add habit" button. On Today you can rename and delete habits you add yourself; the four starter habits stay fixed there. In Settings you can add, rename and delete any habit, the starter ones too.
- **Streaks** - two streaks ("No scrolling in bed" and "No sugar on weekdays") with a "Log today" button.

### Saving, backup and extras

- **Per-day saving.** Each day has its own record. Progress for a day is saved in your browser and stays when you come back.
- **Save status.** The footer shows "Not saved yet." or "Saved" and updates as you change things.
- **Export backup.** Downloads a JSON file named `nightgarden-backup-YYYY-MM-DD.json`.
- **Import backup.** Reads a backup file, checks the task list, list items and notes, then replaces your data. If the file is bad or the screen cannot render, your current data is kept.
- **Install app.** On browsers that support it, an "Install app" button appears. Nightgarden then runs as an installable app (PWA) and works offline after the first visit.
- **Life tab.** Two cards for daily life outside the nightly routine. The **Budget** card tracks this month's spending against a monthly limit you set. It shows what you spent, how much is left (or how much you are over), a progress bar, and a list of expenses with a name, an amount and a category (Food, Home, Transport, Fun, Health, Other). You can add and delete expenses. The four sample expenses count in every month until you delete them, so the demo budget does not drop to $0 on the 1st of a new month. The **Reading list** card holds books with title, optional author and one of three states: To read, Reading, Finished. Tap the circle to mark a book finished or not read, and tap the label to move a book between To read and Reading. You can add and delete books.
- **Settings tab.** Edit all the content that starts as sample data: habits (add up to 12, rename or delete any habit), note tags, schedule events (time, title, detail, duration), streaks (name, goal in days), 2027 goals, the twelve 2027 month chapters, the four goal-map branches (title, progress %, up to four small goals) and Life Admin items. You can add and delete events, streaks, goals and list items, and edit months, branches and note tags. The water goal and the Effects mode are set here too. Every change is saved right away. Deleting a habit removes its check-ins on every day, and the garden grows one plant for each remaining habit.
- **Night sky.** Behind the cards there is a quiet canvas sky: a star field, an aurora, a moon in its real phase for the selected day, and now and then a shooting star. In the Full Effects mode, stars drift a little and a soft pollen trail follows your taps. On phones with low memory or with data saver on, the sky draws fewer stars and uses less power.
- **Effects setting.** In Settings, the EFFECTS card switches between Full and Calm. Full draws all the stars, the aurora, shooting stars and pollen. Calm keeps a small, still star field and turns off drift, shooting stars and pollen.
- **Reset demo.** Clears your changes and puts the sample data back.
- **Reduced motion.** If your system asks for less motion, or you pick Calm in Settings, the app turns off its entry, garden and sky animations. Cards show their final state at once.
- **One look.** Dark glass cards, lavender and cream accents, a black and navy background with the night sky behind it, and a narrow layout that fits a phone at 440 px.

---

## Run locally

You need [Node.js](https://nodejs.org/) 22 or newer.

```bash
npm install        # install the build tool (Vite). The app has no runtime packages.
npm run dev        # start the dev server at http://127.0.0.1:5173
npm run build      # write the production site to dist/ (also writes dist/sw.js)
npm run preview    # serve the built dist/ folder at http://127.0.0.1:4173
```

Your data lives in the browser, so dev, preview and the live site each keep their own copy.

---

## Project map: what is what

```text
nightgarden/
├── index.html                  Page shell: title, metas, manifest link, night sky layers, app root, script tag
├── package.json                Name, scripts (dev, build, preview), Vite version
├── package-lock.json           Exact locked versions for npm install
├── vite.config.js              Build config + plugin that writes the offline service worker
├── worker/index.js             Tiny host worker: serves the built files
├── freebuff-site.json          Hosting manifest for the live site
├── site-id.txt                 Id of the live site (used for redeploys)
├── public/                     Files copied to dist/ as they are
│   ├── favicon.svg             Small icon for the browser tab
│   ├── manifest.webmanifest    App name, colors and icons for the installable app
│   └── icons/
│       ├── icon-192.png        Home screen icon (small)
│       └── icon-512.png        Home screen icon (large)
├── src/
│   ├── main.js                 All app logic, markup and the Settings editor in one file
│   ├── night-sky.js            Canvas night sky: stars, moon phase, aurora, shooting star, pollen
│   ├── styles.css              All styles: glass cards, layout, garden, night sky, motion
│   └── assets/fonts/           Local font files (Barlow Condensed, Manrope)
├── screenshots/
│   ├── today-440.png           Today tab at 440 px (night sky, water and sleep buttons)
│   ├── week-440.png            Week tab at 440 px
│   ├── life-440.png            Life tab at 440 px (budget and reading list)
│   └── settings-440.png        Settings tab at 440 px (Effects card at the top)
├── .gitignore                  Skips node_modules, dist, .freebuff, .cloud-attachments
└── README.md                   This file
```

### File by file

| File | What it is |
| --- | --- |
| `index.html` | The single HTML page. Sets the title "Nightgarden", the description, the dark theme color, the mobile app metas and the icons. It also holds the night sky layers (`#night-sky` with the sky canvas and the two aurora ribbons, and `#pollen-layer`), the app root and the script tag. The app draws everything else. |
| `src/main.js` | The whole app, with no framework. It holds the starter data, the store, the seven view builders, the Settings editor, the click and form handlers, backup export and import, the install button, the Effects setting and card reveal. |
| `src/night-sky.js` | Draws the night sky on the canvas: stars (112 on most screens, 32 in Calm, fewer on weak devices), the real moon phase for the selected day, an occasional shooting star, and pollen particles on taps. It stops when the Effects mode is Calm, when the system asks for reduced motion, or when the tab is hidden. It also writes the moon phase to a hidden live label for screen readers. |
| `src/styles.css` | The whole look. CSS variables for colors, glass card styles, grid and phone layout, garden plant styles, night sky and aurora styles, screen-entry and card reveal animations, and the reduced-motion rules. |
| `src/assets/fonts/` | The two bundled fonts. Vite copies them into `dist/assets` with hashed names. The app does not load fonts from the internet. |
| `public/favicon.svg` | The tab icon: the lavender flower mark. |
| `public/manifest.webmanifest` | Tells the browser the app name (Nightgarden), its colors and its icons, so it can be installed. |
| `public/icons/` | The 192 px and 512 px PNG icons for the installed app. |
| `vite.config.js` | Builds the site with Vite. Its small plugin `offlineServiceWorker()` runs after the build and writes `dist/sw.js`. The service worker stores every file of that build in a cache named with a short build hash. Page loads ask the network first and fall back to the cached page when offline. Other files come from the cache first. A new build makes a new cache and removes the old ones. |
| `worker/index.js` | The host worker. For every request it asks the host to return the matching file from `dist/` (`env.ASSETS.fetch(request)`). |
| `freebuff-site.json` | Tells the host where the worker is, which folder holds the built site (`dist`), and that this is a single-page app, so unknown paths fall back to `index.html`. It does not contain the site id. |
| `site-id.txt` | The id of the deployed site. A deploy needs it. It is not a secret, and the app never reads it. |
| `screenshots/` | Pictures used in this README. All are taken at 440 px width with reduced motion on, so the cards show their final state. They show the night sky, the Life tab with its budget and reading list, the Effects card in Settings, and the plus and minus buttons on the water and sleep cards. |

### Main parts of `src/main.js`

- **Defaults and demo data** - the tab list, the four starter habits (`move`, `read`, `phone`, `plan`), the sample schedule, year goals, month chapters, map branches, the Life Admin list and sample tasks.
- **Date helpers** - build and read `YYYY-MM-DD` day keys, add days, find the day of the year and the days until a date. Today is always the real local date.
- **Storage** - one JSON record in `localStorage` under the key `another-planner-v2`. It holds `habits`, `days` (one entry per date), `lists`, `notes`, `agenda`, `streaks`, `yearGoals`, `months`, `mapBranches`, `waterGoal`, `effects`, `budget`, `reading` and `savedAt`. If the browser blocks storage, the footer shows a warning instead of crashing.
- **Content checks** - the `normalize...` helpers check each editable part (`agenda`, `streaks`, `yearGoals`, `months`, `mapBranches`, `waterGoal`, `effects`, `budget`, `reading`). Saved data skips bad items. Backup import is strict and rejects a bad file. Old saved data and old backup files do not have these fields, so they load the starting content.
- **View builders** - `renderToday`, `renderWeek`, `renderYear`, `renderMaps`, `renderLife` (budget and reading list), `renderNotes`, `renderSettings`. `render()` puts the top bar, the active view and the footer into the page and keeps keyboard focus in the right place.
- **Settings** - `renderSettings()` draws one card for each editable part. Add and edit forms open in place and close on Save or Escape. `handleSettingsForm()` checks the fields, saves, and the view redraws. Deleting a habit removes its check-ins from every day, and deleting a streak removes its logged days. A saved habit list can be empty: only missing or bad habit data gets the starter habits back.
- **Life view** - `renderLife()` draws the Budget card (`renderBudget`) and the Reading list card (`renderReading`). Budget lines carry a month key (`YYYY-MM`), so the card shows only this month's spending. The sample expenses (`DEMO_BUDGET_ITEMS`) have a `demo` flag and show in every month until you delete them. The `expense` and `book` forms add items, and the `delete-expense`, `toggle-book`, `cycle-book` and `delete-book` actions update them.
- **Night ritual** - `renderRitual()` draws the "Close the day" card. It reuses the normal habit, water and sleep actions, saves the one line through the day note, and `tomorrowFirstTask()` reads the next day's first task. The "tomorrow first task" form (`data-form="ritual-tomorrow"`) adds or renames that task.
- **Water and sleep cards** - `renderWater()` and `renderSleep()` draw both cards on Today with their own plus and minus buttons, separate from the ritual. Water goes up to the goal from Settings (1 to 16 glasses). Sleep goes from 0 to 12 hours in 30-minute steps. Each button disables at its limit.
- **Night sky and effects** - `mountNightSky()` runs the canvas sky. The saved record holds `effects` (`full` or `calm`). The Settings EFFECTS card (`data-action="set-effects"`) changes it, and `render()` passes the chosen day and mode to `nightSky.update()`. `motionIsReduced()` returns true for Calm or for the system reduced-motion setting, and stops the card reveal and the sky motion.
- **Actions** - one click listener and one submit listener read the `data-action` and `data-form` values, update the state, then redraw.
- **Backup** - `exportBackup()` downloads the JSON file. `importBackup()` checks the file shape and the list, task and note items before it saves. If anything is wrong, it alerts the user and keeps the current data.
- **Install and offline** - listens for `beforeinstallprompt` to show the "Install app" button, and registers the built service worker in production only.

---

## Data and backups

- **Where the data is:** only in this browser, in `localStorage`. There is no account, no server database and no tracking.
- **Per day:** tasks, the day note, water, sleep, habit check-offs and streak logs belong to that date. The habit list, streak list, schedule, year goals, months, map branches, Life Admin list, notes and water goal are shared across days. The ritual's "one line" is the day note, and its "tomorrow's first task" is the first task of the next day's record.
- **Backup format:** a JSON file with this shape:

  ```json
  { "app": "another-planner", "version": 2, "exportedAt": "...", "data": { ... } }
  ```

  The name `another-planner` inside the file and in the storage key is kept on purpose from the app's first name. Old backups and old saved data still work after the rename to Nightgarden, and backups made before the Settings tab load the starting content for the parts that are new.
- **Reset:** "Reset demo" clears the saved record and restores the sample data.

---

## How it is hosted

The live app runs on Freebuff Sites (Cloudflare):

1. `npm run build` writes the site and `dist/sw.js` to `dist/`.
2. A deploy uploads `dist/` plus the worker and manifest from `freebuff-site.json` to the site named in `site-id.txt`.
3. The host serves every file through the worker, which hands the request to the static files.

The site id and web address still carry the old name `another-planner-wwa7k2`. Renaming the site would change the address, so it was left as it is.

---

## Tech

- Plain HTML, CSS and modern JavaScript (ES modules). No UI framework, no runtime packages.
- [Vite](https://vite.dev/) 8 as the only dev tool: dev server and production build.
- Inline SVG for all icons and the garden plants.
- A plain canvas for the night sky (stars, moon phase, shooting star) and CSS for the aurora ribbons and pollen.
- Self-hosted fonts: Barlow Condensed and Manrope.
- Web app manifest plus a generated service worker for install and offline use.
