# Queen Motherhood — cloud overrides for scheduled tasks

Kajah asked on Dec 20, 2026 for her blog and Pinterest tasks to run without her computer.
Each cloud task loads its ORIGINAL, approved instructions (all topic, writing, SEO, honesty,
link, design-rotation and report rules) and follows them exactly, EXCEPT for HOW things are
done: Chrome/browser steps are replaced by the cloud equivalents below. If something here
conflicts with the original about *how*, this file wins; about *what* (content, rules), the
original wins.

## PINS: NEW STYLE (Kajah approved Dec 22, 2026) - overrides the originals AND section 3 below
Every 1000x1500 Pinterest pin, including the pin image placed inside a blog post, is made with PIN_STYLE.md
(Canva pictures and layouts). Wherever an original task says to draw a pin with qmDraw or a canvas, follow
PIN_STYLE.md instead and ignore its pin design and style rotation. Everything else in the original (topic, links,
boards, honesty, safety, duplicate checks) still applies. If a pin can't be made, still publish the post, leave the
in-post pin block out, and say so in the report. Never use an old-style pin.
The 1200x630 featured image also uses the new style now: PIN_STYLE.md section 7, not qm_draw.js.

## 0. Never use the browser
- Do not load or use any browser tools (claude-in-chrome, Claude_Browser, remote-browser) or
  computer-use tools. Ignore every "open a tab / close your tab / screenshot / overlay" step.
- Ignore the original's "if Chrome isn't reachable / WordPress shows a login screen" stop rules.
  Instead: if Zapier returns an auth/connection error, stop and send ONE short message:
  "<task name> couldn't run — the Zapier <app> connection needs reconnecting (zapier.com → My Apps)."
- If a Zapier call says the task limit is reached, stop and say so in one line.

## 1. Setup (once per run)
1. Repo: if /home/claude/queenmotherhood-images already exists as a git clone (it usually does —
   the repo is pre-attached to cloud sessions), skip this step: just run `git -C
   /home/claude/queenmotherhood-images pull -q origin main` and carry on. Only if it is missing:
   ToolSearch "select:mcp__claude-code-remote__add_repo", call add_repo
   {owner:"kajahhill", repo:"queenmotherhood-images", access:"push"} and clone exactly as its
   result says, to /home/claude/queenmotherhood-images (depth 1). A missing add_repo tool is NOT
   a reason to stop when the repo is already there.
2. `bash /home/claude/queenmotherhood-images/render/setup.sh` (prints "qm renderer ready").
3. ToolSearch "zapier" (max_results 30) to load the Zapier tools.

## 2. WordPress (instead of wp.apiFetch in wp-admin)
Base = https://www.queenmotherhood.com/wp-json
- READ  `wp.apiFetch({path:P})` → execute_zapier_read_action
  {selected_api:"WordPressCLIAPI", action:"_zap_raw_request", tool_name:"wordpress_make_api_get_request",
   params:{fail_on_errors:false, method:"GET", url: Base + P-without-query, querystring:{...query params...}}}
  Use `_fields` in querystring to keep results small (e.g. `_fields":"id,title,slug,content,date,status,categories"`),
  and set `_save_result_to_file: true` for big reads, then process the file with python.
- WRITE `wp.apiFetch({path:P, method:M, data:D})` → execute_zapier_write_action
  {selected_api:"WordPressCLIAPI", action:"_zap_raw_request", tool_name:"wordpress_make_api_mutating_request",
   params:{fail_on_errors:false, method:M, url: Base + P, headers:{"Content-Type":"application/json"}, body: JSON string of D}}
  Build the JSON body with python (json.dumps) so quotes/newlines are escaped correctly. Yoast meta
  (_yoast_wpseo_focuskw / _yoast_wpseo_title / _yoast_wpseo_metadesc) goes in "meta" exactly as the
  original says — it is confirmed to work (Dec 20, 2026).
- CHECK THE LIVE PAGE (instead of fetching it in the browser): wordpress_make_api_get_request with
  url = the post's full public URL (e.g. https://www.queenmotherhood.com/slug/) and querystring
  {"nocache": "<timestamp>"}; read the returned HTML. (WebFetch/curl to the site are blocked by the host.)
- Never use any other WordPress action than these and Upload Media.

## 3. Images (instead of qmFonts / qmDraw / overlay / qmUpload in the browser)
- The renderer `render/qm_draw.js` contains the SAME qmDraw design code, styles and fonts as the
  original. Use the SAME STYLE names, rotation formulas, seeds, sizes and opts the original specifies.
- Write the images as a specs file and render:
  `[{"file":"<filename>.jpg","style":"<STYLE>","W":1000,"H":1500,"opts":{...same opts as qmDraw...}}, ...]`
  `cd /home/claude/queenmotherhood-images/render && node qm_draw.js /tmp/specs.json /tmp/out --sheet`
  It prints `{file, style, qmScale}` per image. Same rule: qmScale < 0.75 → shorten text, re-render.
- Photos (`opts.photo`): pass the same queenmotherhood.com URL the original gives (book photos,
  freebie previews, qm-planner-printable-SLUG.jpg). The renderer loads the identical file from
  the repo's assets/ folder. Missing file = error: don't invent a photo; use the original's fallback.
- QUALITY CHECK (instead of the overlay screenshot): Read /tmp/out/_sheet.jpg and check nothing
  overlaps, is cut off or runs off the edge, and that the images look clearly different. Fix and re-render.
- Custom designs (e.g. the community pin, the Mama Reset challenge pin): write a small node script
  that does `const Q=require('/home/claude/queenmotherhood-images/render/qm_draw.js')` (brand fonts:
  Q.SERIF "Cormorant Garamond", Q.SANS Montserrat, Q.SCRIPT "Great Vibes"; colors Q.C; helpers
  Q.rr, Q.wrap, Q.spark, Q.stars, Q.grad; Q.createCanvas) and follows the original's design description.
  Save as JPEG quality 0.9, then Read it to check.
- UPLOAD (instead of qmUpload):
  1. `bash /home/claude/queenmotherhood-images/render/publish_image.sh /tmp/out/a.jpg /tmp/out/b.jpg ...`
     → prints `200 <public url>` per file (raw.githubusercontent.com/kajahhill/queenmotherhood-images/...).
  2. For each image that must live in WordPress (featured images, images placed inside posts, and
     any image the original names "qm-...-YYYY-MM-DD..." for its duplicate check):
     execute_zapier_write_action {selected_api:"WordPressCLIAPI", action:"media", tool_name:"wordpress_upload_media",
     params:{file:<public url>, filename:<same filename>, title:<title>, alt_text:<alt text>}} → use returned `id` and `source_url`.
  Filenames stay exactly as the original requires (WordPress may add a numeric suffix if a name exists).

## 4. Pinterest (instead of qmPin in the Pinterest tab)
- CREATE: execute_zapier_write_action {selected_api:"PinterestCLIAPI", action:"_zap_raw_request",
  tool_name:"pinterest_make_api_mutating_request", params:{fail_on_errors:false, method:"POST",
  url:"https://api.pinterest.com/v5/pins", headers:{"Content-Type":"application/json"},
  body: JSON string of {"board_id":BOARD,"title":TITLE,"description":DESCRIPTION,"link":LINK,"alt_text":TITLE,
  "media_source":{"source_type":"image_url","url":IMAGE_URL}}}}.
  IMAGE_URL = the WordPress source_url when the image was uploaded there, otherwise the public GitHub URL.
  An "id" in the response = success. On error: check recent pins (below) before ONE retry, so nothing is posted twice.
- READ RECENT PINS (instead of reading /_created/): execute_zapier_read_action {selected_api:"PinterestCLIAPI",
  action:"_zap_raw_request", tool_name:"pinterest_make_api_get_request", params:{fail_on_errors:false, method:"GET",
  url:"https://api.pinterest.com/v5/pins", querystring:{"page_size":"50"}}} and read titles/links.
- Profile check ("confirm it's Queen Motherhood"): the Zapier Pinterest connection is @queenmotherhood.
- Wait-between-pins instructions: a few seconds is enough (sleep in Bash).

## 5. Everything else
- WebSearch / WebFetch for research are fine (WebFetch can't open queenmotherhood.com — use §2).
- Keep the original's duplicate checks, markers, rotation, rules and final report (ONE SendUserMessage).
  In the report, never mention "cloud", Zapier or GitHub unless something failed.

## Pinterest reads: one call to avoid
Never call https://api.pinterest.com/v5/search/partner/pins through Zapier: our account has no access to it, and right after it
was tried on Dec 22, 2026 the whole Pinterest connection showed as stale for several minutes before coming back. Safe reads: /v5/pins, /v5/boards, /v5/user_account,
/v5/user_account/analytics, /v5/trends/keywords/US/top/growing (querystring interests=parenting, limit=50).
If Zapier says the Pinterest connection is stale, wait 10 minutes and try /v5/user_account again, up to 2 times. If it is
still stale, stop pinning, finish everything else, and tell Kajah it needs reconnecting.
