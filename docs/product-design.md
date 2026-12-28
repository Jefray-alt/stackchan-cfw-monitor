# StackChan Dog Monitor

Product design · Brainstorming draft

[MVP feature roadmap and development status](mvp-roadmap.md)

## The idea

When I’m away from home and wonder how my dog is doing, I can open the monitor in a browser, look around the room, listen, and say something while still hearing what’s happening. It should feel like a quick video call with the StackChan. I can move its head if my dog leaves the frame and end the call when I’m done.

The starting point is one official M5Stack StackChan (K151 or K151-R) and one owner. **The MVP should work when StackChan moves between compatible Wi-Fi networks, with private access over Tailscale.** The owner can open the controller from any device with a compatible browser and access to the tailnet. Where the browser supports it, the owner can also install the app or add a shortcut. The same private address works after the robot moves to a new location.

## The first check-in

1. **Set up once, then take it to another network.** Connect StackChan to Wi-Fi, enroll it in the owner’s Tailscale network, and open the private monitor page in a browser. Check the camera, microphone, speaker, and head controls. At a new location, enter the new Wi-Fi details on a local setup screen or page. StackChan rejoins the same tailnet using its existing identity. [Install Tailscale](https://tailscale.com/docs/install)
2. **Open and connect.** Select **Connect** to stream video from StackChan’s camera and hear the room in the browser. Both LED strips near the top sides of StackChan’s head glow steady green while the session is live. The controller device’s microphone starts muted.
3. **Look and listen.** Drag the on-screen joystick with touch or a mouse to pan and tilt, including diagonally. On release, the joystick springs back to center and StackChan stops moving, holding the view you just found. Room audio has its own mute control.
4. **Say something.** Select the mic icon once to send microphone audio from the controller device to StackChan’s speaker. Select it again to mute. The icon and its label show whether the mic is on or muted. Room audio stays on if listening is enabled. If the owner declines mic permission, the camera, room audio, and joystick are still available.
5. **End the check-in.** Select **End** to mute the mic and return StackChan to standby. The green glow turns off when the session ends or drops. If the connection drops, show **Reconnecting** or **Offline**, disable the joystick, and mute the controller mic. When the view comes back live, the joystick and green glow return. The owner selects the mic icon again to speak.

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

The first build to try is a StackChan that joins the tailnet directly using MicroLink, a community ESP-IDF component for the ESP32-S3. The robot would carry its tailnet identity between networks, so the controller can reach it from the same private network even when StackChan moves. This approach needs a test on StackChan before we commit to it. [MicroLink in the ESP Component Registry](https://components.espressif.com/components/camm2325/microlink) · [Tailscale’s supported clients](https://tailscale.com/docs/install)

Start with a private HTTPS page hosted through Tailscale Serve on an existing tailnet device. That host handles the HTTPS certificate and can be on a different network from StackChan. The browser uses the secure page to request microphone access. Keep the app, video, audio, and controls private to the tailnet, restrict access to the owner, and leave Funnel and public port forwarding disabled. [MicroLink’s documented limits](https://github.com/CamM2325/microlink#status-and-limitations) · [Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) · [Browser microphone requirements](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)

Start with 2.4 GHz Wi-Fi that has internet access, including a compatible phone hotspot. Hotel or guest networks with a browser sign-in are outside the initial Wi-Fi setup flow. [M5Stack’s StackChan Wi-Fi requirements](https://docs.m5stack.com/en/StackChan/)

## Product choices to try

| Choice | Starting point and what to learn |
| --- | --- |
| **Joystick feel** | Try fine adjustments and wider sweeps with touch and a mouse while watching the feed. Tune the response so it’s easy to stop on the dog. |
| **Camera placement** | Aim the starting view at the dog’s usual bed or play area. Check the view in daytime and evening light to decide where StackChan should sit and how much pan and tilt range is useful. |
| **Green glow brightness** | Tune the side strips so the live indicator is easy to see in the room. Observe how the dog responds to the glow, head movement, and voice from the speaker. |

## What we’ll learn before picking the setup

First verify that StackChan can be reached through Tailscale on two independent Wi-Fi networks, including after a restart. Then try video, simultaneous two-way audio, and head control together from a browser on a different network, such as cellular or another Wi-Fi network. Check both a direct Tailscale connection and a relayed one. If the firmware cannot reliably run the VPN alongside the call, a portable Tailscale router that travels with StackChan is the fallback to consider.
