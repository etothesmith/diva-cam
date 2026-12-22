# Diva Cam: Sing & Shine!

Play: https://etothesmith.github.io/diva-cam/

Sister app of Princess Genesis. Saves, stickers and offline files are kept separate, so both can live on one device.

An ad-free, offline-ready learning castle (PWA) for young children. It's plain HTML/CSS/JS with **no build step and no outside libraries**. Everything runs, including the font, from this folder.

## Run it
- **Quick preview:** any static server, e.g. `python3 -m http.server` in this folder, then open `http://localhost:8000`.
- **Install on a tablet/phone:** host the folder over HTTPS (GitHub Pages, Netlify or Cloudflare Pages all work). Open it in Safari or Chrome, then use **Share → Add to Home Screen** (iOS) or **Install app** (Android). After one visit it works with no Wi-Fi.
- After changing code, bump `VERSION` in `sw.js` so installed copies update.

## What's inside
```
index.html            app shell (splash/audio unlock, top bar, parent gear)
manifest.json, sw.js  PWA install + offline cache
css/styles.css        pastel theme, animations, layout (phone + tablet)
fonts/                Fredoka (OFL), bundled for offline use
js/assetManifest.js   ★ asset registry: drop files in, no code changes
js/audio.js           narrator (Web Speech + MP3 override), synth instruments, melodies, mic level
js/cam.js         Animated Diva Cam component (6 poses, outfits, crowns, SVG fallback)
js/ui.js              confetti, drag-or-tap, gentle hints, celebrations, parent gate
js/store.js           localStorage save: stickers, progress, outfit, settings
js/app.js             router, Castle Map hub, grown-up settings
js/modules/           story · stage · abc · count · studio · coloring
assets/               cam/ scenes/ props/ audio/  (your Gemini art + voice go here)
AUDIO_SCRIPT.md       every spoken line + lyric with its line ID
ASSET_CHECKLIST.md    every image slot with filename, size, description
GEMINI_ASSET_SCRIPT.md copy-paste prompts for the remaining Gemini art
```

## What's in it
- **6 worlds:** Storytime (6 stories), Sing-Along Stage (4 songs), Sparkle ABCs (sounds, A–Z and 1–5 tracing, word builder), Count & Sort (counting, number find, shapes, colors, patterns, memory match), Creation Castle (stickers and dress-up), and the Coloring Castle (10 pages).
- **Levels:** each activity gets a little harder every time it's finished, up to level 3, shown as 👑 crowns on its button. Level 1 has fewer choices and smaller numbers; level 3 adds more letters, 4-letter words, ABC patterns, new shapes and 8-card memory.
- **Art:** Diva Cam is Gemini's art everywhere. Dress-up recolors her gown live and swaps crowns over the tiara.

## Toddler rules built in
- Every screen speaks its own instructions. The big glowing 🔊 button repeats them.
- No timers, buzzers, red X's or "game over." A wrong pick gets a soft boop and a spoken hint. After 2 misses the right answer glows.
- Every draggable item can also just be **tapped**. Drop zones accept drops about 40 px outside their edges.
- Tap targets are at least 72 px. Each activity is 3–5 rounds and ends with confetti, a cheer and a new sticker.
- Settings sit behind the faint ⚙️: hold for 3 seconds, then answer a simple sum.
- Mic Mode is **off by default**. A grown-up turns it on in settings. It only reads loudness in real time and never records.
- Respects the device's "reduce motion" setting.

## Sing-Along Songs (new)
Stage → **Sing-Along Songs** opens six call-and-repeat songs: Shapes, Numbers, Letters, Phonics, Self-Esteem and Sports.
- Lyrics, timings and animation cues: `assets/songs/songs_data.json`. Readable lyric sheets: `docs/songs/`.
- Drop the Gemini song tracks into `assets/songs/audio/` (names in the README there). A song without its track plays in **practice mode**: the narrator sings the leader lines over a soft beat and pauses for "Your turn!".
- Art: follow `GEMINI_ASSET_PROMPTS.md` (6 backgrounds and 8 sprite sheets on #FF00FF). Sheets are chroma-keyed and sliced in the browser.
- Grown-ups can tap the progress bar to jump within a song.

## Content database (stories & games)
All story and game content lives in **`data/`**, not in the code:

- **`data/stories.json`** has `scenes` (background, CSS class and floating decor for each scene key) and `stories` (15 stories).
- **`data/games.json`** holds `phonics` (letter, sound and two pictures), `easyLetters`, `words3` / `words4` (the Word Builder), and `count.things`, `count.colors`, `count.pairs` / `count.third` (patterns) and `count.memory`.

To add a story, copy any story object in `stories.json`, give it a new `id` (e.g. `story16`), and edit it. Page types:
- a read page: `{ "scene", "pose", "text", "taps": [[emoji, propKey|null, x%, y%, sound, "spoken line", size?, anim?]] }`
- a choice page: `"choice": { "q", "key", "opts": [{ "v", "icon", "color", "say" }] }`; later pages can vary with `"text": { "if": "<key>", "<v1>": "...", "<v2>": "..." }`
- a find page: `"find": { "q", "opts": [{ "e", "n", "ok": true }], "yes", "hint" }`
- the last page: `"feelings": true` (or your own `[{ "v", "icon", "say" }]`)

Poses: idle_wave, thinking, singing, dancing, reading, celebrate, detective, hug, sleepy. Sounds: tweet, chime, sparkle, giggle, notes, hoot, pop, pour, twinkle, clap, whoosh, breathe, brush, lullaby, loud, soft. Props are the keys in `js/assetManifest.js`.
After editing, run `node tools/build_voice_lines.js` so new lines show up in Voice Studio and the Gemini voice generator.

## Narrator voice
The "Gemini narrator voice" workflow copies the clips both apps share from princess-genesis every day, then makes the lines only Diva Cam says with this repo's `GEMINI_API_KEY` secret. Lines without a clip use the device voice.

## Diva Cam's world
Cam is a little fashion superstar, not a princess. Her home is the Glam House: Story Lounge, Counting Closet, Design Studio, Coloring Studio, Chill Lounge, Glam Studio. Instead of crowns she has star sunglasses and hats (`assets/crowns/hat_*.png`). Her poses are `assets/cam/diva_*.png` and the home screen plays them as a short strut loop (`PG.liveModel` in `js/cam.js`). Saved data keeps its old name (princessCam.v1) on purpose, so nobody loses progress. The app moved from /princess-cam/ to /diva-cam/ on Dec 22, 2026.

## Letters, words, numbers and sprites

- `js/modules/learn.js` + `data/learn.json`: Word Cards, Big & Little, Letter Hunt, Letter Train, Rhyme Time, Read It, Number Board (to 100), Count to 20, More or Less, Add & Take Away, Missing Number. Add words in the JSON file.
- `js/sprites.js`: character animation. A trick is a list of `[pose, milliseconds]`; frames live with the other poses.
- `js/looks.js`: wings, sparkle trails and scene weather.
- `data/games.json` `decor`: things to place in a room. `anim` can be sway, float, glow, rock, spin or breathe.
