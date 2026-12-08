# anniversary

A little site for Sumo & Archi, counting from 9 December 2024.

- **Time since we met**: live counter from 9 Dec 2024.
- **Countdown to the next anniversary**: counts down to the next 9 December.
- **Anniversary pop-up**: on 9 December (in the visitor's own time zone), every time the site is opened it shows a pop-up and plays *Blue* by yung kai instead of the usual welcome screen.
- Stickers live in `assets/`.

## Opening flow

Every day the site opens on a start screen. **Start** plays *Blue* by yung kai straight away and shows the main page. On 9 December it opens with the anniversary pop-up first; **Open your surprise** starts the song and reveals the start screen, and **Continue** goes to the main page.

## Main page (scroll down)

1. The countdown card.
2. **Us 📸**: our selfie in the polaroid frame.
3. **Gifts**: the bear button says "Click here for a gift". Each click shows the next gift: a kiss, a hug, movie night, your favourite dish, chocolate & chips, and a secret special gift. Then it starts again.

A small music player stays pinned to the bottom of the screen.

## Music

*Blue* plays from Spotify ([track](https://open.spotify.com/track/3be9ACTxtcL6Zm4vJRUiPG)). Spotify plays the full song only in a browser logged in to Spotify; otherwise it plays a 30-second preview. For the full song for everyone, add your own `blue.mp3` next to `index.html`: the site uses it instead of Spotify when it's there.

## GIF

The GIF on the start screen and next to the player loads from Pinterest (https://i.pinimg.com/originals/1f/a2/2b/1fa22befc10e3cbacd58c5b407a97997.gif). If it ever stops loading, the start screen falls back to the cat sticker.

## Preview the pop-up any day

Open the site with `?anniversary` at the end of the address, e.g. `index.html?anniversary`.

## After changing styles.css or script.js

`index.html` loads them as `styles.css?v=…` and `script.js?v=…`. Change that number whenever you edit them, so browsers fetch the new version instead of a saved copy.
