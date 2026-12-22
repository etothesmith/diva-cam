# GEMINI_ASSET_SCRIPT.md: what to ask Gemini for next

**Status (Dec 21, 2026):** all 9 Princess Cam poses, the title picture, the icon and her coloring page are made from her own Gemini art and in the app. Use the prompts below only to add or redo something.

Best results: attach `assets/cam/cam_idle_wave.png` and ask for "this exact same princess".

**How to use it**
1. Start a Gemini chat. Attach `assets/cam/cam_idle_wave.png` as the character and style example.
2. Paste the **Style anchor**, then one prompt at a time.
3. Send the results back to Claude, sheets and all. Claude cuts them out, removes the magenta, builds the dress-color layers, names the files and pushes them live. You don't have to crop or rename anything.

---

## Style anchor (paste this first in every chat)

> Draw this exact same storybook cartoon princess: same face, bright eyes, big joyful smile, deep brown skin tone, coily dark hair in one big puff on top and a small puff at the back, with a big purple ribbon bow, small sparkly earrings, a small gold tiara, and a lavender princess dress with white trim and gold shoes. Match the art style and body proportions of the attached cartoon exactly. Soft 2D storybook cartoon style, clean dark outlines, flat pastel colors with one soft shade tone, gentle and calm, nothing scary. Palette: lavender #C9B6F2, sky blue #A9D6F5, butter yellow #FFE08A, mint #B6EBD3, peach #FFC9A8, soft pink #F9C6D8, gold #F7D774. Never put any text, letters, numbers, logos or watermarks in the image.

## Prompt A: Princess Cam, main poses (one sheet)

> Using the style anchor, create a sprite sheet of Princess Cam in 6 poses, full body, all the same scale, in 2 rows of 3 on flat #FF00FF magenta: 1. waving hello, 2. singing into a gold microphone, 3. celebrating with a happy clap, 4. thinking with a finger on her chin, 5. reading a lavender storybook, 6. dancing with arms out.

## Prompt B: title picture

> Using the style anchor, paint a square storybook illustration of Princess Cam singing into a gold microphone on a garden path in front of a pastel castle at sunset, with roses and floating music notes. Keep her in the middle of the picture. No text.

Rule for **every sprite or prop sheet**: *"Place everything on a completely flat pure #FF00FF magenta background, with lots of empty space between items, no shadows on the background, no grid lines, and never use magenta or hot pink inside the artwork."*

---

## Prompt C: three more poses (one sheet)

> Using the style anchor, create a sprite sheet of Princess Cam in 3 new poses, full body, same scale as the attached sheet, side by side on flat #FF00FF magenta:
> 1. **Sleepy**: in soft lavender star pajamas (no tiara), yawning sweetly with one hand over her mouth, holding a small cream teddy bear.
> 2. **Detective**: in her lavender princess dress and tiara, holding a big gold magnifying glass up to one eye, curious happy face.
> 3. **Hug**: in her lavender princess dress and tiara, arms wrapped in a warm hug around a small sky-blue songbird held to her chest, eyes closed and smiling.

App slots: `cam_sleepy.png` (bedtime story), `cam_detective.png` (crown-hunt story), `cam_hug.png` (friendship pages). The app already uses these poses and shows the closest existing pose until they arrive.

---

## Prompts 2–4: props and stickers (3 sheets of 9)

Each one replaces an emoji in the app: story surprises, counting items, instruments, the sticker tray and rewards.

**Prompt 2: animal friends sheet**
> Using the style anchor (props only, no Cam), draw 9 separate cute storybook animals in a 3×3 arrangement on flat #FF00FF magenta, each one centered in its own space with lots of room between: a small sky-blue songbird, a white bunny, a grey kitty cat, a brown owl, a pastel unicorn with a gold horn, a green frog, a yellow rubber duck, a cream teddy bear, a little orange fox.

**Prompt 3: royal treasures sheet**
> Using the style anchor (props only), draw 9 separate items in a 3×3 arrangement on flat #FF00FF magenta: a gold royal crown with pastel gems, a sparkly lavender gem, a cupcake with lavender frosting and a cherry, a gold twinkle star, a lavender heart, a gold music note, a magic wand with a star tip, a woven royal basket (empty, seen from the front), a treasure chest (open lid, gold trim).

**Prompt 4: music and nature sheet**
> Using the style anchor (props only), draw 9 separate items in a 3×3 arrangement on flat #FF00FF magenta: a gold sparkle microphone, a rainbow xylophone, a tambourine with ribbons, a small gold harp, a little drum, a fluffy white cloud, a pink flower, a lavender-and-yellow butterfly, a smiling sleepy crescent moon. Then, separately, a small rainbow arc.

---

## Prompt 5: scene backgrounds (one per chat message)

Scenes are backgrounds only, with **no Cam in them**. Ask for **square, 2048×2048**, with the bottom third kept calm and simple because Cam and the big buttons sit there. Paste the style anchor, then:

> Create a square storybook background scene with no characters in it, soft pastel colors, gentle light, calm and simple in the bottom third, with no text. Scene: **___**

| Fill in the blank | App file |
|---|---|
| a pastel fairy-tale castle on a green hill with a soft rainbow and fluffy clouds | `castle_hub.png` |
| a cozy royal library with tall pastel bookshelves, a window seat and soft lamps | `royal_library.png` |
| an enchanted flower garden with butterflies, a winding stone path and rose bushes | `enchanted_garden.png` |
| a friendly sunny forest with mushrooms, soft trees and floating glowing music notes | `story_forest.png` |
| a royal music stage with lavender curtains, gentle spotlights and twinkling stars | `starlight_stage.png` |
| a starry-night garden tea party with paper lanterns, a little table and teacups | `story_tea_party.png` |
| a bright castle courtyard with treasure, gems and colorful banners | `counting_castle.png` |
| a castle art studio tower with paints, ribbons, crayons and an easel | `creation_castle.png` |
| a pastel rainbow bridge over soft clouds after the rain, with a gentle sun | `story_rainbow_bridge.png` |
| a princess bedroom at night with a canopy bed, a moon in the window and a night light | `story_bedroom_night.png` |

---

## Prompt 6: 10 coloring pages (one per message)

The app's paint bucket needs **pure black outlines on pure white**, with every area a **closed shape** so taps fill cleanly. Paste the style anchor, then:

> Create a children's coloring book page for a 3-year-old: **pure black line art on a pure white background**, thick even outlines, large simple closed shapes, no shading, no gray, no color, no texture, no text. Square 1024×1024. Subject: **___**

| Fill in the blank | App file (`assets/coloring/`) |
|---|---|
| Princess Cam (from the attached sheet) waving, full body, in her princess dress and tiara | `coloring_01_princess.png` |
| a fairy-tale castle with three towers, flags, a door and a sun | `coloring_02_castle.png` |
| a little songbird singing on a branch with music notes | `coloring_03_songbird.png` |
| a big royal crown with gems, stars and diamonds around it | `coloring_04_crown.png` |
| a butterfly above three flowers | `coloring_05_butterfly.png` |
| a cupcake with frosting, a cherry, sprinkles and hearts | `coloring_06_cupcake.png` |
| a rainbow with two clouds and a sun | `coloring_07_rainbow.png` |
| a sparkle microphone with stars and music notes | `coloring_08_microphone.png` |
| a bunny holding a carrot, with a flower | `coloring_09_bunny.png` |
| a cute unicorn face with a horn, mane and stars | `coloring_10_unicorn.png` |

The app already has built-in line art for all 10, so these are upgrades. Any page you don't send keeps its built-in drawing.

---

## Optional: narrator voice clips

If you want Cam or a narrator to sound like a real voice, generate MP3s for the lines in `AUDIO_SCRIPT.md`, naming each file after its line ID (example: `story1_p1.mp3`). Send them to me and I'll switch them on. Any line without a clip keeps the built-in voice.
