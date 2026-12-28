# StackChan Dog Monitor MVP roadmap

[Product design and check-in flow](product-design.md)

Track development feature by feature. Use **Not started**, **In progress**, or **Developed**. Mark a feature **Developed** once it meets its completion check on the official StackChan (K151 or K151-R) and an iPhone.

## Feature checklist

| Feature | Status | Completion check |
| --- | --- | --- |
| Monitor firmware | Not started | Install the custom firmware on StackChan and boot into monitor standby. |
| Home Wi-Fi setup | Not started | Connect StackChan to home Wi-Fi and confirm the monitor can see it online. |
| Private Tailscale access | Not started | The owner’s iPhone reaches the private HTTPS app through a home Tailscale gateway. Verify that the actual media and control connections stay on the tailnet and home LAN, including after reconnecting. Keep Funnel and router port forwarding disabled. [Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) |
| Owner sign-in and pairing | Not started | The owner can pair the robot and start a private session. The monitor enforces the pairing for both viewing and control. |
| iPhone Home Screen app | Not started | Add the private HTTPS app through Safari and open the monitor directly from its Home Screen icon with Tailscale connected. |
| Start and end a check-in | Not started | Tap **Connect** to start the StackChan camera feed and room audio on the iPhone. Tap **End** to stop camera and audio streaming and return the robot to standby. The iPhone camera stays off throughout. |
| Live camera view | Not started | See the dog’s usual spot on the iPhone. If the feed stalls, the app clearly marks the view as stale. |
| Listen to the room | Not started | Hear StackChan’s microphone on the iPhone and mute or unmute playback using the **Listen** control. |
| Talk through StackChan | Not started | Tap the mic icon once to speak through StackChan’s speaker and again to mute. The icon shows the current mic state. When listening is enabled, room audio stays intelligible while the owner speaks. If mic permission is declined, video, listening, and the joystick still work. |
| Self-centering pan and tilt joystick | Not started | Drag one thumb to pan and tilt, including diagonally. On release, the joystick returns to center and the head holds the view. Motion stops if the connection drops. |
| Green live-session lights | Not started | Both side LED strips glow steady green during the live session, regardless of the phone mic state. They turn off when the session ends or disconnects. |
| Away-from-home access | Not started | With Wi-Fi off and Tailscale active on the iPhone, start a check-in over cellular, view video, listen and speak, and move the head without anyone touching StackChan at home. Disconnect Tailscale and confirm the off-home check-in ends and the monitor is unreachable. |
| Connection and power recovery | Not started | A dropped session shows **Reconnecting** or **Offline**, disables the joystick, and mutes the phone mic. Check that locking the phone also mutes the mic. After StackChan or home Wi-Fi restarts, the owner can connect again from away with the mic muted. |

## MVP release check

From the iPhone Home Screen on a normal outing, open the monitor over Tailscale, find the dog with the joystick, listen, speak, and end the session. Repeat after a home Wi-Fi or robot restart and confirm the next session starts with the phone mic muted. On cellular, turn Tailscale off and confirm that the monitor page and live session are unreachable.
