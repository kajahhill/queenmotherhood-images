# Queen Motherhood pin style (Kajah approved Dec 22, 2026)

Every Pinterest pin from EVERY task (daily pins, daily blog, Mama's Mind, community, backup) is made
with this recipe. It REPLACES every older pin design: never make a pin with qmDraw / qm_draw.js,
never use the old styles (night, ivory, split, arch, bold, blush, photo), and never fall back to them.
The wide 1200x630 image at the top of a blog post (featured image) matches: see section 7.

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

## 3. Pick the template
All templates live in the Canva folder "Queen Motherhood Pin Templates" (FAHef2cSn8c) and are listed in
`pins/templates.json` (id, design_id, page, name, family, good_for, status, last_used). A weekly task adds more.
"Layout N" anywhere in these files means template id N.
- Read research/pinterest-winners.md first: it says which formats moms are saving now.
- Use only status "active". Choose ones whose good_for fits the topic, then take the one with the OLDEST last_used
  (empty counts as oldest). Never the same template as the previous pin in pins/log.csv, nor twice in one day.
- At least one of each day's pins is from family "list" (checklists and tip sheets get saved the most).
- family "book" is for book pins only. family "wide" is for blog featured images only (section 7).
- If a design or page can't be opened, Kajah may have removed it: set its status to "retired" and pick another.
- Fewer list items than the template has: delete the extra rows, boxes and numbers cleanly. Never invent items to fill it.
- Never edit, move or delete a template itself; always work on a copy.
- You may change the band/panel color within the brand (plum #4A1F4F, cream #FBF4E6, blush #F3DED8, sage #DDE6D8,
  peach #F6C79E, gold #C9A24B). Keep dark text on light and light on dark.

## 4. Build it
1. copy-design the template's design_id with page_numbers [its page] -> new design id.
2. read-design with open_transaction true (_save_result_to_file true): get locator ids from
   design_content (python/jq) and read the code_guide once.
   (text_align takes start, center, end or justify; "left" fails.)
3. edit-design-v2 (keep_open): replace_text for each line; for the picture remove the old image element,
   add_image the new media id at the same top/left/width/height, then layer it to "back" (layer runs in
   a second call, once the image has an id); update_title "QM pin YYYY-MM-DD <topic>".
4. Look at the thumbnail. No face covered, no text cut off, wrapped badly or hard to read.
   Shrink or shorten text to fix. "Overlap" warnings for text sitting on its panel or picture are expected.
5. finalize commit with commit_despite_warnings true.
6. export-design {type:"jpg", quality:92, width:1000, height:1500} -> a temporary https link.
7. Zapier WordPress Upload Media: file = that link, filename and alt text as the task says -> source_url.
8. Zapier Pinterest create pin (CLOUD_OVERRIDES.md section 4) with image url = the WordPress source_url.
   Send only the fields listed there; add no extra labels or notes.

## 5. Words
- On the pin: one promise, readable on a phone. Headline max ~7 words, starting from what moms search.
- A number must match the post exactly (count the tips). Every tip or list item must really be in that
  post or freebie. No medical claims, promises, fake reviews, "#1" or "bestseller".
- queenmotherhood.com on every pin. Never the name Kajah in text (the book cover photo is fine).
- Pin title: max 100 characters, search phrase first, and NOT close to any title in log.csv or the last
  100 pins. Description: 2 natural sentences plus 3-5 hashtags.

## 6. Log it
After each pin add a line to pins/log.csv (date,slot,pin_id,url,layout,media_id,title) and update last_used in
library.json and in templates.json. Then `git pull --rebase origin main`, commit as "Queen Motherhood"
<queenhillbooks@gmail.com>, push. slot = blog | mamas-mind | older | freebie | planner | book | community.

## 7. Wide blog image (1200x630 featured image)
Kajah approved Dec 22, 2026: it matches the pin and replaces the old text-only design. Never use qm_draw.js for it.
- Use the SAME picture as that post's pin (no extra Canva AI picture).
- Templates in family "wide" in templates.json (7 = cream text left, 8 = plum text right, plus any added later).
  Use the one with the oldest last_used.
- Build as in section 4 with that page. The picture is 600 wide x 900 tall; move its "top" (0 to -270) so the
  face and hands show and nothing important is cut off.
- Text: small line, big topic word(s), small line, queenmotherhood.com. Same truth rules as section 5. Shrink the big
  line if it is longer than about 9 characters, or break it into two lines and re-space the rest.
- Export {type:"jpg", quality:92, width:1200, height:630}. Upload to WordPress as SLUG-featured.jpg with real alt text,
  and set it as the post's featured_media.
- If it can't be made, still publish the post without a featured image and say so in the report, so it can be added.
