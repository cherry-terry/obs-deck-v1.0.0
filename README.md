# OBS Deck

OBS Studio on the Ajazz AKP03E (and other Stream Dock devices): knobs for every audio track with live meters, stream and record keys with on-air frames, scenes with tally, virtual camera, replay buffer and more.

It talks to the WebSocket server built into OBS 28 and newer and follows OBS events, so the keys stay right even when you click things in OBS itself. If OBS closes, the keys turn grey and the plugin reconnects on its own.

Made for the Ajazz AKP03E. Also for MiraBox, VSDinside and [Fifine AmpliGame D6](#which-devices-work), which use the same app. There is also a [version for Elgato Stream Deck](elgato).

<p align="center"><img src="obs-steam-deck-social-banner.jpg" width="1280" alt="OBS Deck on an AKP03E"></p>

<p align="center"><a href="https://deck.k10pixel.com/?app=obs-deck"><img src="https://img.shields.io/badge/▶_Live_demo-deck.k10pixel.com-f3fe39?style=for-the-badge" alt="Live demo"></a> <a href="https://github.com/cherry-terry/obs-deck-v1.0.0/releases/latest"><img src="https://img.shields.io/github/downloads/cherry-terry/obs-deck-v1.0.0/total?style=for-the-badge&amp;label=downloads&amp;color=2ecc71" alt="Downloads"></a> <a href="https://github.com/cherry-terry/obs-deck-v1.0.0/issues/new"><img src="https://img.shields.io/badge/Report_a_problem-GitHub-ff6b5e?style=for-the-badge" alt="Report a problem"></a> <a href="elgato"><img src="https://img.shields.io/badge/Elgato_Stream_Deck-supported-3ddc84?style=for-the-badge" alt="Elgato Stream Deck: supported"></a></p>

## Contents

- [Features](#features)
- [Which devices work](#which-devices-work)
- [Install](#install)
- [Connect to OBS](#connect-to-obs)
- [Actions](#actions)
- [Key states](#key-states)
- [Presets](#presets)
- [Troubleshooting](#troubleshooting)
- [Requirements](#requirements)
- [More plugins](#more-plugins)

## Features

- 🎚️ **Volume on the knobs** for any OBS audio input: turn to change (1 to 5 dB a step), press to mute. Turning up unmutes.
- 🔀 **Track Switcher**: one knob picks the input, another knob or key set to *Follow Track Switcher* controls it. Dots on the key show where you are in the list.
- 📊 **Live levels**: bar meters with a red fader mark, or an analog VU meter with a needle.
- 🎛️ **Duo Meter**: two inputs on one key, for example mic and game. The row lights up while its knob turns.
- 🔴 **On-air frames**: hazard tape around Stream, Record, the live scene and a muted mic, yellow while paused or starting.
- 🎬 **Scenes with tally**: LIVE for the program scene, NEXT for the preview in Studio Mode. Up to 4 scenes on one key, or pick any scene with a knob.
- 🛡️ **No accidental stops**: stopping the stream or the recording needs a half-second hold.
- 🔌 **Self-healing connection**: grey keys while OBS is closed, back to normal within 3 seconds after it starts.

## Which devices work

| Device | Knobs | Status |
|---|---|---|
| Ajazz AKP03E | 3 | Tested |
| Other Ajazz, MiraBox and VSDinside devices with the Stream Dock app | depends on the model | Should work, not tested |
| Fifine AmpliGame D6 with the fifine Control Deck app | none | Should work, not tested |
| Elgato Stream Deck | only Stream Deck + | [Works](elgato), tested with Stream Deck Mobile |

### No knobs on your device?

OBS Deck still works, but **changing the volume needs a knob**. Keys do the rest:

| What you want | With a knob | With keys only |
|---|---|---|
| Change the volume of an input | Turn | Not available |
| Mute an input | Press | Tap **Track Volume**, or hold **Track Switcher** |
| See the level and the volume | On a **Track Volume** key | On a **Track Volume** key |
| Choose an input | Turn **Track Switcher** | Tap **Track Switcher** to go to the next one |
| Choose a scene | Turn **Scene Switcher**, press to go live | A **Scene** key for each scene |

Stream, record, sources, replay, screenshot and the other actions never need a knob.

## Install

### Ajazz, MiraBox, VSDinside and Fifine

1. Download `com.diy.obs.sdPlugin` from the [releases](../../releases) (or clone this repository).
2. Copy the `com.diy.obs.sdPlugin` folder to `%APPDATA%\HotSpot\StreamDock\plugins`.
3. Restart Stream Dock. The actions appear in the **OBS Deck** category.

On a Fifine D6 the app is called **fifine Control Deck** (3.10.188 or newer). The folder and the steps are the same.

### Elgato Stream Deck

1. Download [com.diy.obs.streamDeckPlugin](https://github.com/cherry-terry/obs-deck-v1.0.0/releases/latest/download/com.diy.obs.streamDeckPlugin).
2. Double-click the file and confirm the installation in the Stream Deck app.
3. Drag actions from the **OBS Deck** category onto your keys, or onto the dials of a Stream Deck +.

Needs Windows and the Stream Deck app 7.1 or newer. If something does not work, please [open an issue](https://github.com/cherry-terry/obs-deck-v1.0.0/issues/new).

**Stream Deck +** shows every dial on the touch strip. Turn a dial to change the volume, choose an input or a scene. Press it, or tap the strip, to mute or to go to the scene.

<img src="screenshots/elgato-touch-strip.png" alt="Touch strip of Stream Deck +: microphone and music levels, a muted track and the live scene" width="820">

## Connect to OBS

1. In OBS open **Tools > WebSocket Server Settings** and tick **Enable WebSocket server**.
2. Press **Show Connect Info** to see the port and the password.
3. Put any OBS Deck action on a key and open its settings. The **OBS connection** panel opens on its own while the plugin is not connected.
4. Fill in the address `127.0.0.1` (or the IP of your streaming PC), port `4455` and the password, then press **Save and connect**. The dot turns green.

All keys share this one connection, so you do it once. The lists of inputs, scenes and sources in the settings come straight from OBS and update when you add something there.

<p align="center"><img src="screenshots/settings.png" width="360" alt="Settings panel"></p>

## Actions

Tap means a short press. Hold means half a second or longer.

### Audio

| Key | Action | What it does | Settings |
|:---:|---|---|---|
| <img src="screenshots/actions/track.png" width="96"> | **Track Volume**<br>key and knob | **Knob:** turn changes the volume, press mutes.<br>**Key:** shows the live level and the volume, tap mutes. | *Audio input*: any OBS input with audio, *First audio input* (default) or *Follow Track Switcher*.<br>*Look*: bar meter or analog VU.<br>*Knob step*: 1, 2, 3 or 5 dB.<br>*Icon*: auto or pick one. |
| <img src="screenshots/actions/track-vu.png" width="96"> | **Track Volume**, VU look | The same action with *Look: Analog VU meter*. The needle shows the level (0 VU = -18 dBFS), the dot shows the fader. The backlight goes off when muted. | |
| <img src="screenshots/actions/switcher.png" width="96"> | **Track Switcher**<br>key and knob | **Knob:** turn picks the next or previous input, press mutes it.<br>**Key:** tap moves to the next input, hold mutes it. Dots show the position. | *Inputs to cycle through*: tick the ones you need, none ticked means all.<br>*Look*: bar or VU. |
| <img src="screenshots/actions/duo.png" width="96"> | **Duo Meter**<br>key | Two inputs on one key with live meters. Tap mutes the top one, hold mutes the bottom one. A red **M** marks a muted input. | *Top*, *Bottom*: OBS inputs. |
| <img src="screenshots/actions/mic.png" width="96"> <img src="screenshots/actions/mic-off.png" width="96"> | **Mic Mute**<br>key | Tap mutes or unmutes. Muted shows a crossed mic, MIC OFF and a red hazard frame. | *Microphone*: OBS input. |

### Output

| Key | Action | What it does |
|:---:|---|---|
| <img src="screenshots/actions/stream-off.png" width="96"> <img src="screenshots/actions/stream.png" width="96"> | **Stream** | Tap goes live. While live it shows the time, bitrate and dropped frames. A tap while live only says HOLD TO STOP; a hold stops the stream. |
| <img src="screenshots/actions/record.png" width="96"> <img src="screenshots/actions/record-paused.png" width="96"> | **Record** | Tap starts, the next taps pause and resume. Hold stops. Shows the time and file size, with a yellow frame while paused. |
| <img src="screenshots/actions/vcam.png" width="96"> | **Virtual Camera** | Tap starts or stops the OBS virtual camera. On: the icon breathes blue. Off: the icon is crossed out. |
| <img src="screenshots/actions/replay.png" width="96"> | **Replay Buffer** | Tap saves a replay (or starts the buffer when it is off). Hold stops the buffer. Shows OFF IN OBS when the replay buffer is disabled in OBS. |
| <img src="screenshots/actions/screenshot.png" width="96"> | **Screenshot** | Tap saves a PNG of the program scene to the OBS recording folder as `Screenshot YYYY-MM-DD HH-MM-SS.png`. |

### Scenes and sources

| Key | Action | What it does | Settings |
|:---:|---|---|---|
| <img src="screenshots/actions/scene.png" width="96"> <img src="screenshots/actions/scene-next.png" width="96"> | **Scene** | Tap switches to the scene. In Studio Mode the first tap puts it in preview (green frame, NEXT), the next tap sends it on air (red frame, LIVE). Hold cuts straight to air. With extra scenes a tap moves to the next one and dots show which is selected. | *Scene*, plus up to 3 *More scenes*. |
| <img src="screenshots/actions/scenesw.png" width="96"> | **Scene Switcher**<br>key and knob | **Knob:** turn picks a scene, press puts it on air.<br>**Key:** shows the picked scene, tap puts it on air, hold cuts. All Scene Switchers share one selection, so a knob and a key work together. | *Scenes to cycle through*: none ticked means all. |
| <img src="screenshots/actions/source.png" width="96"> | **Source Visibility** | Tap shows or hides a source in a scene. Hidden: crossed-out eye. | *Scene*, *Source*. |
| <img src="screenshots/actions/studio.png" width="96"> | **Studio Mode** | Tap turns Studio Mode on or off. Scene keys then show LIVE and NEXT. | |
| <img src="screenshots/actions/stats.png" width="96"> | **Stats** | OBS frame rate, CPU use and dropped frames, updated every 2 seconds. | |

## Key states

| Look | Meaning |
|---|---|
| Red and black hazard frame | On air: streaming, recording, live scene, mic off |
| Yellow and black hazard frame | Recording paused, stream starting or reconnecting |
| Green frame, NEXT | Scene waiting in preview (Studio Mode) |
| Grey dashed frame, OBS OFFLINE | OBS is closed or the connection failed; retrying every 3 s |
| Highlighted row or key | Its knob is turning right now |
| Red **M** in Duo, MUTED in Track | Input is muted |
| Blue breathing icon | Virtual camera is on; crossed out when off |

<p align="center"><img src="screenshots/actions/offline.png" width="96" alt="OBS offline"></p>

## Presets

Three ready layouts for the AKP03E: 6 keys, a big knob on the left and two small knobs. Drag the actions onto the device as listed and set them up. Input and scene names are examples; pick your own from the lists.

### 1. Gaming stream

For streaming games: everything about the stream on the top row, sound on the knobs.

<p align="center"><img src="screenshots/presets/streamer.png" width="420" alt="Gaming stream preset"></p>

| Place | Action | Settings |
|---|---|---|
| Key 1 | Stream | |
| Key 2 | Record | |
| Key 3 | Scene | *Scene*: Gameplay, *More scenes*: Just Chatting, BRB |
| Key 4 | Duo Meter | *Top*: Mic, *Bottom*: Game |
| Key 5 | Track Volume | *Audio input*: Follow Track Switcher |
| Key 6 | Mic Mute | *Microphone*: Mic |
| Big knob | Track Volume | *Audio input*: Mic, *Knob step*: 1 dB |
| Knob 2 | Track Volume | *Audio input*: Game, *Knob step*: 2 dB |
| Knob 3 | Track Switcher | *Inputs*: Music BG, Donat Alert, Discord, Desktop Audio |

How it plays: turn the big knob for the mic and the second one for the game; the Duo key lights the row you touch. The third knob picks any other input, and key 5 follows it, so you see its level and volume. Press the knob to mute it. Tap key 3 to step through your three scenes.

### 2. Podcast / Just Chatting

For talk streams and recordings where voices matter most: two VU meters and a mic mute in easy reach.

<p align="center"><img src="screenshots/presets/podcast.png" width="420" alt="Podcast preset"></p>

| Place | Action | Settings |
|---|---|---|
| Key 1 | Mic Mute | *Microphone*: Mic |
| Key 2 | Record | |
| Key 3 | Stats | |
| Key 4 | Track Volume | *Audio input*: Mic, *Look*: Analog VU meter |
| Key 5 | Track Volume | *Audio input*: Discord, *Look*: Analog VU meter |
| Key 6 | Duo Meter | *Top*: Music BG, *Bottom*: Donat Alert |
| Big knob | Track Volume | *Audio input*: Mic, *Knob step*: 1 dB |
| Knob 2 | Track Volume | *Audio input*: Discord, *Knob step*: 1 dB |
| Knob 3 | Track Volume | *Audio input*: Music BG, *Knob step*: 3 dB |

How it plays: keep the needles of both voices around 0 VU with the first two knobs and ride the music under the voices with the third. Stats warns you about dropped frames before the audience does.

### 3. Scene director

For shows with several cameras or screens, run in Studio Mode: prepare the next scene, then send it on air.

<p align="center"><img src="screenshots/presets/director.png" width="420" alt="Scene director preset"></p>

| Place | Action | Settings |
|---|---|---|
| Key 1 | Scene | *Scene*: Camera |
| Key 2 | Scene | *Scene*: Screen |
| Key 3 | Scene | *Scene*: BRB |
| Key 4 | Studio Mode | |
| Key 5 | Source Visibility | *Scene*: Screen, *Source*: Webcam |
| Key 6 | Replay Buffer | |
| Big knob | Scene Switcher | *Scenes*: none ticked (all) |
| Knob 2 | Track Volume | *Audio input*: Mic |
| Knob 3 | Track Switcher | *Inputs*: none ticked (all) |

How it plays: with Studio Mode on, tap a scene key once to load it in preview (green NEXT), and tap again to put it on air (red LIVE). Or turn the big knob to any scene and press it to go live. Key 5 hides the webcam overlay on the screen scene, and key 6 saves the last moments as a replay.

## Troubleshooting

Something does not work, or you have an idea? [Write to me on GitHub](https://github.com/cherry-terry/obs-deck-v1.0.0/issues/new): name your device, the plugin version and what happened.

- **Keys show OBS OFFLINE**: OBS is not running, or its WebSocket server is off. Start OBS and check [Connect to OBS](#connect-to-obs).
- **Wrong password**: the settings panel says so. Copy it again from Show Connect Info. If you turn authentication off in OBS, leave the password empty.
- **Replay Buffer says OFF IN OBS**: enable it in OBS **Settings > Output > Replay Buffer**.
- **An input is missing**: only inputs with audio are listed. Inputs added in OBS show up on their own.
- **The VU needle barely moves**: the meter is calibrated so that normal speech sits around 0 VU. Very quiet sources stay on the left; raise their gain in OBS.
- **A setting shows "(not in OBS)"**: the input or scene was renamed or deleted in OBS. Pick it again in the settings.
- The plugin writes a log to `com.diy.obs.sdPlugin/plugin/log/plugin.log`.

## Requirements

- Windows 10 or 11, Stream Dock or fifine Control Deck 3.10.188 or newer
- OBS Studio 28 or newer (obs-websocket 5 built in)

## More plugins

More free, open-source plugins for the same devices:

| Plugin | What it does |
|---|---|
| 📈 [**Metrics**](https://github.com/cherry-terry/ajazz-system-metrics) | CPU, RAM, GPU, disk, network, battery and FPS, live on your keys |
| 🎧 [**Audio Profiles**](https://github.com/cherry-terry/ajazz-audio-profiles) | Switch speakers, headphones and microphones, mix programs, push to talk |
| 🎺 [**Soundboard**](https://github.com/cherry-terry/ajazz-soundboard) | Play short sounds into your microphone while you talk |
| 🍅 [**Pomodoro**](https://github.com/cherry-terry/ajazz-pomodoro) | Focus timer: work, take a break, repeat |
| 🚛 [**ETS2 Dash**](https://github.com/cherry-terry/ajazz-ets2-dash) | Live telemetry and truck controls for Euro Truck Simulator 2 and American Truck Simulator |
| 💬 [**Slack Keys**](https://github.com/cherry-terry/ajazz-slack-keys) | Unread Slack messages, people, channels, your status and a notification pause |
| 🎵 [**Now Playing**](https://github.com/cherry-terry/ajazz-now-playing) | Control your music player: cover, track, volume and VU meter |
| 📅 [**Meeting Deck**](https://github.com/cherry-terry/ajazz-meeting-deck) | Google Meet, Zoom and Teams: next meeting, one-tap join, mic, camera and hand |
| 🎨 [**Icon Packs**](https://github.com/cherry-terry/ajazz-icon-packs) | 111 app icons for your keys in three styles, PNG and SVG |

Try them in the browser at [deck.k10pixel.com](https://deck.k10pixel.com/).

---

© 2026 [cherry-terry](https://github.com/cherry-terry)
