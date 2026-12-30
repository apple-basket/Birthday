# Birthday Club · The Birthday Exhibition

A surprise delivery leads to seven rooms. Tap the action button or Biscuit to advance. Skip intro goes straight to the cover. Index links to any room, replays the greeting, and offers reduced motion and personalization. The four to six minute estimate assumes reading and making a print. There is no minimum visit time.

## Exhibition checklist

- [x] Delivery. Biscuit delivers a birthday text, pretends to leave, then offers the real gift. Three beats, a flying lid and a balloon burst lead into a circular wipe.
- [x] Cover. Chunky lettering, a yellow sunburst and a stamped ticket introduce a cobalt knot. Drag to spin it or scroll to follow it into the studio.
- [x] Sculpture. Turn the piece on a mint dotted stage and try four forms with their own wishes.
- [x] Possibilities. Pick a word for the year. Each word has a movement and a short invitation.
- [x] Little things. Nine illustrated stickers each reveal a wish. The last choice goes on the print.
- [x] Personal room. Open an envelope on a gingham table to read the birthday letter.
- [x] Print room. Remix the chosen word and sticker, change the ink and layout, add a drawing and export a PNG.
- [x] Celebration. Release the ribbon for the final greeting. Replay returns to the original delivery.

The animation uses GSAP and native scrolling. The sculpture uses Three.js meshes and a depth-buffered Canvas renderer. All illustrations are local vector art. The lettering pairs Lilita One and Patrick Hand with DM Sans. The optional soundtrack starts muted.

## Running and editing

Run `npm ci` and `npm run dev`. The production command `npm run build` writes the site and the offline edition. Set defaults in `src/content.js` or use Index → Personalize. Preview changes stay local. Save HTML embeds the greeting, fonts and audio in a standalone file. Edit Biscuit’s dialogue in `src/Prologue.jsx`.

## Credits and verification

The greeting, typed chat, fake-out, countdown and balloon sequence adapt [Fajar Ghifari Nugroho’s happybirthday](https://github.com/fajarghifar/happybirthday/tree/57b79ef567cb391dec6675ee9ef31c03c443e9f9) for React. See `public/licenses/happybirthday.txt` for the MIT notice. The build also includes that notice in the standalone HTML. Biscuit and the outdoor scene are original illustrations.

Chromium checks covered the intro, skip, reveal, exhibition rooms, Biscuit sticker selection, letter, print preview, finale and replay. Layout review included 1440 × 886, 390 × 844, 1280 × 720 and 320 × 568 browser viewports. Physical devices and actual visitor duration were not measured.
