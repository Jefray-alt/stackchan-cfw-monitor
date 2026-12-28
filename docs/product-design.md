# StackChan Dog Monitor

Product design · Brainstorming draft

[MVP feature roadmap and development status](mvp-roadmap.md)

## The idea

When I’m away from home and wonder how my dog is doing, I can tap an icon on my iPhone, look around the room, listen, and say something while still hearing what’s happening. It should feel like a quick video call with the StackChan. I can move its head if my dog leaves the frame and end the call when I’m done.

The starting point is one official M5Stack StackChan (K151 or K151-R) on home Wi-Fi and one owner using an iPhone. **Private away-from-home access over Tailscale is part of the MVP.** The owner adds the single-page web app to the iPhone Home Screen through Safari. The setup uses the same icon and private address at home and away. [Apple’s Home Screen web app guide](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios)

## The first check-in

1. **Set up once at home.** Connect StackChan to home Wi-Fi and connect the iPhone and home gateway to the same Tailscale network. Pair the robot with the owner and add the private monitor page to the iPhone Home Screen. A setup check confirms the camera, microphone, speaker, and head controls are ready before the owner leaves. [Tailscale for iPhone](https://tailscale.com/docs/install/ios)
2. **Open and connect.** The icon opens directly to the monitor. Tap **Connect** to start streaming video from StackChan’s camera and hear the room on your iPhone. Both LED strips near the top sides of StackChan’s head glow steady green while the session is live. The iPhone mic starts muted.
3. **Look and listen.** Drag a thumb on the on-screen joystick to pan and tilt, including diagonally. When the thumb lifts, the joystick springs back to center and StackChan stops moving, holding the view you just found. Room audio has its own mute control.
4. **Say something.** Tap the mic icon once to send iPhone audio to StackChan’s speaker. Tap it again to mute. The icon and its label show whether the mic is on or muted. Room audio stays on if listening is enabled. If the owner declines mic permission, the camera, room audio, and joystick are still available.
5. **End the check-in.** Tap **End** to mute the mic and return StackChan to standby. The green glow turns off when the session ends or drops. If the connection drops, show **Reconnecting** or **Offline**, disable the joystick, and mute the iPhone mic. When the view comes back live, the joystick and green glow return. The owner taps the mic icon again to speak.

```text
Dog Monitor                            Live
+-----------------------------------------+
|                                         |
|           Live StackChan camera         |
|                                         |
+-----------------------------------------+

                  .--------.
                 /          \
                |     ●      |   Pan / tilt
                 \          /
                  '--------'

         Listen on        [🎙 Muted]
                  End check-in
```

## First-release scope

The first release is a foreground, live-only monitor with a single viewer. Possible follow-ons are bark alerts, recordings, a second household viewer, and saved camera positions.

## Private remote access

Use Tailscale as the only remote entry point for the monitor, media, and controls. StackChan stays on home Wi-Fi and a Tailscale-capable device at home gives the iPhone a private path to it. An existing subnet router or always-on home computer may cover this role. The Tailscale tunnel runs between the iPhone and that home device. StackChan is reached on the home LAN. [Tailscale subnet routers](https://tailscale.com/docs/features/subnet-routers)

Use Tailscale Serve for the app’s private HTTPS address so Safari can request mic access. Limit access to the owner through the tailnet policy, and leave Tailscale Funnel and public port forwarding disabled. On an outing, the iPhone connects to the same private address over cellular with Tailscale active. If Tailscale is disconnected, the monitor is unreachable from outside the home. [Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) · [Safari microphone secure-context requirement](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)

## Product choices to try

| Choice | Starting point and what to learn |
| --- | --- |
| **Joystick feel** | Try fine adjustments and wider sweeps one-handed while watching the feed. Tune the response so it’s easy to stop on the dog. |
| **Camera placement** | Aim the starting view at the dog’s usual bed or play area. Check the view in daytime and evening light to decide where StackChan should sit and how much pan and tilt range is useful. |
| **Green glow brightness** | Tune the side strips so the live indicator is easy to see in the room. Observe how the dog responds to the glow, head movement, and voice from the speaker. |

## What we’ll learn before picking the setup

Try running the live call on StackChan over the private route first. The first cellular test needs to prove that the app, video, both audio directions, and head control all use that route. If StackChan or the routed media path falls short, test whether the home gateway can run the media session while keeping it private to the same Tailscale network.
