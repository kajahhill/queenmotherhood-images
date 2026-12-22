# Daily pins: older blog post + freebie (Kajah approved Dec 22, 2026)

Goal: 3 pins a day in total. The daily blog task pins its own new post. This task makes the other TWO.
Read PIN_STYLE.md and CLOUD_OVERRIDES.md first. Work alone; finish with ONE short SendUserMessage.
TODAY and weekday are America/New_York. D = whole days from 2026-11-18 to TODAY.

## 1. Don't double up
Read pins/log.csv after a git pull. If a slot below already has a row for TODAY, skip it. Also read the 50 newest
pins (CLOUD_OVERRIDES.md section 4) in case a pin went out but was not logged. Both done: end quietly.

## 2. Slot A
- Mon, Fri, Sat: OLDER BLOG POST (slot "older").
- Tue, Thu: nothing. The Mama's Mind post takes this place.
- Wed: PLANNER (slot "planner") -> https://www.queenmotherhood.com/collection/ , board 259097853501601322.
  Any "photo" template with a mom planning. True features only: week-by-week tracking, gentle checklists, hospital
  bag checklist, birth plan, appointment notes, syncs on phone and laptop, four editions, from $27.
  Never call the planner or its printables free. Never show a made-up planner page; the only product
  images allowed are the blurred previews in assets/qm-planner-printable-*.jpg.
- Sun: BOOK (slot "book") -> https://www.queenmotherhood.com/shop/ , board 259097853501601317. Layout 6 with
  book photo MAHefkoi4SM or MAHefknHhi0, alternating. Never draw a cover. Never offer the bonus toolkit free.

OLDER BLOG POST: list published posts from WordPress (id, slug, title, link, date). Choose one with NO row for
its url in log.csv; until every post has a new-style pin, take the ones moms search most first (hospital bag,
postpartum recovery, morning sickness, sleep, signs of labor, birth plan, breastfeeding), then the rest.
After that, choose the post whose last pin is oldest. Skip pregnant-covid-vaccine and anything published in the last 7
days. READ the post before writing the pin. Board: Pregnancy Tips 259097853501601317, Hospital Bag & Birth
Prep 259097853501601319, Postpartum Recovery 259097853501601320, Newborn Essentials 259097853501601321,
Pregnancy & Postpartum Meals 259097853501601323.

When the older post's pin is done, also refresh that post's wide top image with PIN_STYLE.md section 7, using the same
picture: upload it, then POST {"featured_media": NEW_ID} to /wp/v2/posts/ID. Change NOTHING else in the post (not
the text, title, date, slug or links). Skip this if its featured image file already ends in "-featured.jpg" and was made
on or after 2026-12-22. Leave the old image file in the Media Library.

## 3. Slot B, every day: FREEBIE (slot "freebie"), usually a "list" template (3, 13, 14 or a newer one)
D%3==0 Hospital Bag Checklist -> /free-hospital-bag-checklist/ , board 259097853501601319. Items you may show:
  Gown or Robe, Nursing Bras (2-3), Non-Slip Socks, Slippers, Phone Charger, Lip Balm, Toiletries, Hair Ties,
  Going Home Outfit, Nursing Pads | Swaddle Blanket, Hat, Mittens, Socks, Soft Baby Blanket, Sensitive Wipes |
  Snacks and Drinks, Change of Clothes. Pack by 35-37 weeks.
D%3==1 Postpartum Recovery Tracker -> /free-postpartum-recovery-tracker/ , board 259097853501601320. Shows: energy, sleep,
  mood, healing, hydration, nutrition; morning and evening reflections; pain and mood tracker; affirmations;
  monthly reflection; birth story page.
D%3==2 Mama Reset Checklist -> /free-mama-reset-checklist/ , board 259097853501601317. Shows: ground yourself,
  nourish your body, refresh your space, reset your mind; mood scan; 4-2-4 breathing; mini body reset;
  micro-affirmations.
Links start with https://www.queenmotherhood.com. Say FREE and printable. Show at most 10 items. New headline,
picture and angle each time. Never offer any other freebie.

## 4. Search words
First read research/pinterest-winners.md (weekly: rising Pinterest searches, most-saved pins, what to copy as an idea).
Use https://raw.githubusercontent.com/kajahhill/queenmotherhood-images/main/research/vidiq-latest.md (or research/vidiq-latest.md
here) if dated within 7 days, plus these real Pinterest searches: hospital bag checklist for mom / printable / first time mom,
hospital bag must haves, pregnancy tips first trimester / third trimester, pregnancy must haves, postpartum recovery,
postpartum checklist for mom, postpartum essentials, fourth trimester tips, self care for new moms, mom burnout
tips, pregnancy planner printable / digital, first / second / third trimester checklist, pregnancy books to read,
gift for pregnant friend. Only ones that match the pin.

## 5. Files
WordPress filenames: qm-pin-TODAY-older.jpg, -planner.jpg, -book.jpg, -freebie.jpg.

## 6. Report
ONE SendUserMessage: each pin's headline, where it links, layout, new or reused picture; whether the post's top
image was refreshed; how many posts still need the new style; "nothing needed from you", or what failed in one line.
On MONDAYS also add numbers for the last 7 full days from
https://api.pinterest.com/v5/user_account/analytics (start_date, end_date): impressions, pin clicks, outbound clicks, saves; and
the best new-style pin by outbound clicks (GET /v5/pins with pin_metrics=true). State them plainly.
