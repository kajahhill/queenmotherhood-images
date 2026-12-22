# Queen Motherhood pin style (Kajah approved Dec 22, 2026)

Every Pinterest pin from EVERY task (daily pins, daily blog, Mama's Mind, community, backup) is made
with this recipe. It REPLACES every older pin design: never make a pin with qmDraw / qm_draw.js,
never use the old styles (night, ivory, split, arch, bold, blush, photo), and never fall back to them.
(The 1200x630 blog FEATURED image is not a pin and still uses qm_draw.js.)

Why: about 140 old text-on-color pins got 573 views and 0 clicks to the site. The pins that rank on
Pinterest show pregnant moms, big headlines, numbers and readable checklists.

## 1. Tools
ToolSearch "select:mcp__Canva__generate-image,mcp__Canva__get-generate-image-job,mcp__Canva__copy-design,mcp__Canva__read-design,mcp__Canva__edit-design-v2,mcp__Canva__export-design,mcp__Canva__upload-asset-from-url"
plus the Zapier tools. The shell cannot open canva.com; never try to download from it.

## 2. Pick the picture
`pins/library.json` lists pictures already in Canva (media id, what it shows, tags, last_used).
- New blog post or Mama's Mind post: generate ONE new picture for it.
- Every other pin: reuse a library picture that truly fits the topic, not used in the last 7 days.
  Generate a new one only if none fits.
- At most 2 new pictures a day across all tasks (count today's "added" dates). This stretches the
  Canva AI allowance. If generation fails or the limit is reached, use the best-fitting library picture.
  If nothing fits, skip that pin and say so in the report.
- Prompt for a photo look (about 3 of 4 pins): "Warm natural-light lifestyle photograph of ...", neutral
  cozy home, realistic hands, subject in the lower two thirds, top third plain wall, "No text, no logos.
  Vertical.", aspectRatio PORTRAIT_2_3. Illustrated look (about 1 in 4): "Modern flat editorial
  illustration with soft grain texture ...", plum, peach, cream, gold.
- Moms: mostly Black women, with real variety over time in age (include late 30s and 40s), body size, hair,
  skin tone, clothes and room. Never the same person in the same clothes in two new pictures.
  Never a real or famous person.
- Always kind and dignified: no nudity, no sexualized poses, no blood, wounds or medical procedures.
  Safe sleep always: a sleeping baby is alone, on its back, in an empty crib or bassinet.
- Loss, trying to conceive, infertility: NO bump, baby, ultrasound or pregnancy test. Use tea, flowers,
  a journal, a window, two women talking. Mental health: calm and hopeful, never someone in crisis.
- generate-image returns a jobId: wait ~45 s, then poll get-generate-image-job. LOOK at the picture. Extra
  fingers, odd limbs, stray text or anything unsafe: do not use it.
- Add each new picture to library.json.

## 3. Pick the layout
Master design DAHefo1H5Hs ("QM PIN MASTER", never edit or delete it). Pages:
1. Photo + plum band: small line, HUGE topic word(s) (max ~10 characters per line at size 150), small line
2. Full picture, headline top left, cream card at the bottom
3. FREE PRINTABLE checklist: headline, white card with two short lists, picture below
4. Cream headline panel on top, picture below, plum button
5. Headline on top, picture, card with 4 numbered tips
6. Book photo on top, blush panel with headline and button (book pins only)
Never use the same layout as the previous pin in pins/log.csv, nor twice on one day. You may also change
the band/panel color within the brand (plum #4A1F4F, cream #FBF4E6, blush #F3DED8, sage #DDE6D8,
peach #F6C79E, gold #C9A24B) so pins don't all look alike. Keep dark text on light and light on dark.

## 4. Build it
1. copy-design DAHefo1H5Hs with page_numbers [the page] -> new design id.
2. read-design with open_transaction true (_save_result_to_file true): get locator ids from
   design_content (python/jq) and read the code_guide once.
3. edit-design-v2 (keep_open): replace_text for each line; for the picture remove the old image element,
   add_image the new media id at the same top/left/width/height, then layer it to "back" (layer runs in
   a second call, once the image has an id); update_title "QM pin YYYY-MM-DD <topic>".
4. Look at the thumbnail. No face covered, no text cut off, wrapped badly or hard to read.
   Shrink or shorten text to fix. "Overlap" warnings for text sitting on its panel or picture are expected.
5. finalize commit with commit_despite_warnings true.
6. export-design {type:"jpg", quality:92, width:1000, height:1500} -> a temporary https link.
7. Zapier WordPress Upload Media: file = that link, filename and alt text as the task says -> source_url.
8. Zapier Pinterest create pin (CLOUD_OVERRIDES.md section 4) with image url = the WordPress source_url.
   Do NOT add an AI label or "AI" wording: Kajah decided this on Dec 22, 2026.

## 5. Words
- On the pin: one promise, readable on a phone. Headline max ~7 words, starting from what moms search.
- A number must match the post exactly (count the tips). Every tip or list item must really be in that
  post or freebie. No medical claims, promises, fake reviews, "#1" or "bestseller".
- queenmotherhood.com on every pin. Never the name Kajah in text (the book cover photo is fine).
- Pin title: max 100 characters, search phrase first, and NOT close to any title in log.csv or the last
  100 pins. Description: 2 natural sentences plus 3-5 hashtags.

## 6. Log it
After each pin add a line to pins/log.csv (date,slot,pin_id,url,layout,media_id,title) and update last_used in
library.json. Then `git pull --rebase origin main`, commit as "Queen Motherhood"
<queenhillbooks@gmail.com>, push. slot = blog | mamas-mind | older | freebie | planner | book | community.
