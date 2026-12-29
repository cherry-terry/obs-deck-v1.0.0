# OBS Deck for Elgato Stream Deck (beta)

**Not tested on a real Stream Deck yet.** It passed the Elgato validator and tests on a simulated Stream Deck. If something does not work, please [open an issue](https://github.com/cherry-terry/obs-deck-v1.0.0/issues/new).

## Install

1. Download [com.diy.obs.streamDeckPlugin](https://github.com/cherry-terry/obs-deck-v1.0.0/releases/latest/download/com.diy.obs.streamDeckPlugin).
2. Double-click the file and confirm the installation in the Stream Deck app.

Needs Windows and the Stream Deck app 7.1 or newer.

## Touch strip

**Stream Deck +** shows every dial on the touch strip. Turn a dial to change the volume, choose an input or a scene. Press it, or tap the strip, to mute or to go to the scene.

<img src="../screenshots/elgato-touch-strip.png" alt="Touch strip of Stream Deck +: microphone and music levels, a muted track and the live scene" width="820">

## Notes

- Turn on the WebSocket server in OBS, see the [main README](../README.md#connect-to-obs).
- Works on keys. On Stream Deck + the dials also control tracks, inputs and scenes.
- `com.diy.obs.sdPlugin` is the source of the same plugin.
