# anniversary

A little site for Sumo & Archi, counting from 9 December 2024.

- **Time since we met**: live counter from 9 Dec 2024.
- **Countdown to the next anniversary**: counts down to the next 9 December.
- **Anniversary pop-up**: on 9 December (in the visitor's own time zone), every time the site is opened it shows a pop-up and plays *Blue* by yung kai instead of the usual welcome screen.
- Stickers live in `assets/`.

## Opening flow

Every day the site opens on a start screen. **Start** plays *Blue* by yung kai, then shows the main page. On 9 December the anniversary pop-up is the start screen instead.

## Music

*Blue* plays from Spotify ([track](https://open.spotify.com/track/3be9ACTxtcL6Zm4vJRUiPG)). Spotify plays the full song only in a browser logged in to Spotify; otherwise it plays a 30-second preview. For the full song for everyone, add your own `blue.mp3` next to `index.html`: the site uses it instead of Spotify when it's there.

## GIF

Save your GIF as `assets/cute.gif`. It shows on the start screen and next to the player. Until it's there, the cat sticker shows on the start screen.

## Preview the pop-up any day

Open the site with `?anniversary` at the end of the address, e.g. `index.html?anniversary`.
