# Immersive Story Club: website handoff

Hi Claudia! This folder holds the new homepage as a working prototype, plus everything needed to rebuild it in WordPress.

**Start here:** open `index.html` in a browser. Everything works offline except the Google Fonts.
The live prototype is also on claude.ai (Danielle will share the link). This folder and that link are the same page.

**This folder is slightly ahead of the live prototype.** Testing it turned up four small fixes, and they are only in this folder so far:
1. The selected door now turns apricot, and the open drawer's tab turns cream. In the live prototype, the inline background overrode the selected style.
2. The two hero photos no longer overlap each other's captions.
3. The hero handwritten note is slightly smaller (26px), so it stays clear of the photos.
4. On phones, the headset view sits at the top of the screen instead of halfway down the tall hero.

Treat this folder as the source of truth.

---

## What's in the folder

```
index.html          the whole homepage: markup, with layout styles inline
styles.css          shared classes, animations and the paint-texture layers
script.js           the three interactions (headset lift, doors, research drawers)
assets/
  logo/             isc-logo-cream.png, transparent, cream (#FFF0E6)
  textures/         four painting photos, used as transparent layers
  photos/           five photos, already tinted and used on the page
  photos/untinted/  the same five photos without the tint
tools/tint.py       applies the house tints to new photos
```

The prototype has no dependencies and no build step. Most layout lives in inline `style=""` attributes. That suits a prototype, but for WordPress you'll want to move it into the theme's stylesheet or block styles.

---

## Brand

| Role | Colour | Hex |
|---|---|---|
| Main ground (dark sections) | Deep maroon | `#48102D` |
| Headset intro, doors band | Headset dark | `#22060F` |
| Panels, labels, second half of light-section headlines | Plum | `#8B3C6E` |
| Accent: buttons, second half of dark-section headlines | Apricot | `#F08A5D` |
| Apricot on cream backgrounds (readable version) | Burnt apricot | `#C2502A` |
| Text on dark, cards | Blush cream | `#FFF0E6` |
| Light sections | Warm paper | `#F7F3EC` |
| Muted text on dark | Dusty rose | `#C98AA9` |

Use bright apricot `#F08A5D` on dark backgrounds only. On cream it fails contrast, so use `#C2502A` there.

**Type** (all from Google Fonts)
- **Gloock**: headings, big numbers, card titles
- **Work Sans** (400 / 500 / 700): body text, buttons, bold caps labels
- **Reenie Beanie**: handwritten notes only (photo captions, margin notes). Keep it at 22px or larger, or it gets hard to read.

**Signature moves**
- Two-tone headlines: the first half is cream or maroon, the second half is apricot or plum
- Taped paper prints for photos: a white card, a slight rotation, a translucent tape strip, and a pencil caption
- Paper grain over the whole page (an inline SVG `feTurbulence` filter)
- Torn-paper edges between dark and light sections (inline SVG)
- Peeled-layer cards with a turned-down corner (the four doors)

---

## Photos and textures

**House tint (plum), for most photos:** make a greyscale duotone of the photo (shadows `#2A0818`, midtones `#8B3C6E`, highlights `#FBE8F0`), blend it over the original at 55%, then add 6% contrast.
**Accent tint (orange), used sparingly:** same method, with `#3A1206` / `#E0733F` / `#FFF0E6`.
`tools/tint.py` does both: `python3 tools/tint.py in.jpg out.jpg plum`

On the page, photos sit at `opacity: .82` on white cards, so the paper lifts them slightly.

| Photo | Tint | Where |
|---|---|---|
| grayarea-headset-plum.jpg | plum | Hero, large print ("helping someone in") |
| grayarea-stamp-carving-orange.jpg | orange | Hero, small print |
| peabody-atrium-plum.jpg | plum | Learnings row, 1 (the background child's face is blurred, in every copy) |
| howards-ember-orange.jpg | orange | Learnings row, 2 |
| grayarea-artist-circle-plum.jpg | plum | Learnings row, 3 (Veronica Graham, Diatribes) |

**Paint textures:** these are photos of Danielle's paintings, layered as transparent backgrounds (see `.tx`, `.txa` through `.txd` in `styles.css`):
- `paint-pink-stroke.jpg`: tiled across every dark section, `mix-blend-mode: soft-light`, 55% opacity
- `paint-pink-drag.jpg`: mirrored on top of it, `screen`, 7%
- `paint-colour-horizontal.jpg`: behind "Every gathering opens the same way", 26%
- `paint-colour-sweep.jpg`: behind the "Four ways in" doors band, 24%

These are compressed phone exports. **Ask Danielle for the full-size originals** before launch.

The layers sit behind the content using `isolation: isolate` on the section and `z-index: -1` on the layer. Keep that pairing, or the textures will cover the text.

---

## Interactions (`script.js`)

1. **Lifting the headset (hero).** The page opens "inside a headset": two lenses, each showing
   - a torn-paper collage (inline SVG): the same six scraps, arranged differently in each lens
   - four translucent paint washes swirling at different speeds, on top of the collage (`.pb`, `.p1`–`.p4`; the whole layer also turns slowly via `.paint` / `.pr`). The edges are roughened with the `#paint` SVG filter.
   - smoky cut-paper silhouettes drifting across (`.drift`, `.dr`, `.dl`, `.bob`, plus the `#smoke` SVG filter)
   - pencil captions: *what I saw* / *what you saw*

   The right lens is deliberately different: mirrored, rotated, with offset timings. "Lift the headset" adds `.up` to `#hs` (the overlay slides up and fades) and `.on` to `#room` (the room comes from blurred into focus). "Put the headset back on" reverses it.

2. **Four doors (Come / Host / Pilot / Support).** Clicking a door marks it `.sel`, shows its `[data-panel]` (with the `.iris` peel animation) and glides the page to it. On one-column (phone) layouts the panel is moved to sit directly under the tapped door, and moved back below the doors if the screen widens. Each panel gets a **Close** button (added by the script) that folds it away and glides back to its door. Clicking the same door again also closes it.

3. **Research drawers.** The tabs swap which index cards show. All the theory content is in the `THEORY` object at the top of section 3 in `script.js`, so edit it there.

Everything is turned off under `prefers-reduced-motion`. Please keep that in the build.

---

## Links

All contact buttons open an email to **immersivestoryclubs@gmail.com** with the subject shown below.


| Button | Goes to | Status |
|---|---|---|
| See upcoming gatherings | https://luma.com/user/XRstoryclub | done |
| Join the Discord | https://discord.gg/Vf5vA4pXS | done. Check that the invite is set to never expire |
| Field notes (nav, learnings, footer) | immersivestoryclub.substack.com | **guessed address. Confirm the real Substack URL** |
| Bring ISC to your space (Host, footer) | email: "Hosting Immersive Story Club" | done |
| Pilot your work with us | email: "Piloting my VR work with ISC" | done |
| Talk with us about support | email: "Supporting ISC" | done |
| Please reach out, plus the address shown under it | email: "An idea for ISC" | done |
| Reach out! (under the film list) | email: "Workshopping my VR film with ISC" | done |

---

## Before launch

- [ ] Real Substack URL
- [x] Contact email for the buttons (immersivestoryclubs@gmail.com)
- [ ] Discord invite set to never expire
- [ ] Permission to quote each participant publicly (all quotes are anonymous, but check)
- [ ] Photo permissions, especially families and children (Peabody atrium)
- [ ] Confirm the figures: 13 Gray Area gatherings, about 170 visits, up to 44% returning; Howard's 38% average return; 18 films
- [ ] Films missing a director or year: Goliath, Less than 5 Grams of Saffron, Insider-Outsider, Notes on Blindness, The Art of Change, Necuhtli (year), Empathy Creatures, Diatribes, Tales of Soda Island
- [ ] Team listing in the footer (currently Danielle Giroux, Ember Wheeler, Claudia Miranda)
- [ ] Full-size painting originals from Danielle
- [ ] Decide what happens to the old pages: the archive page as "Pilot season", and Substack as "Field notes"
