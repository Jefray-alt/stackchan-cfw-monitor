# StackChan Dog Monitor MVP roadmap

[Product design and check-in flow](product-design.md)

Track development feature by feature. Use **Not started**, **In progress**, or **Developed**. Mark a feature **Developed** once it meets its completion check with the official StackChan (K151 or K151-R). For browser features, verify the flow in compatible desktop and mobile browsers.

## Feature checklist

| Feature | Status | Completion check |
| --- | --- | --- |
| Monitor firmware | Not started | Install the custom firmware on StackChan and boot into monitor standby. |
| Portable Wi-Fi setup | Not started | Join a compatible 2.4 GHz network and use local setup to switch to another network or hotspot without reflashing. StackChan reconnects to its saved Wi-Fi after a restart. |
| On-device Tailscale | Not started | First test MicroLink on the StackChan. Enroll it once, then reach the same tailnet identity from a controller device after moving the robot between two independent Wi-Fi networks and after a restart. Verify direct and relayed connectivity. [MicroLink](https://github.com/CamM2325/microlink) |
| Private Tailscale access | Not started | The owner can open the private HTTPS monitor in a compatible browser and grant access to the device microphone. Verify that media and control connections stay on the tailnet, including when the robot changes Wi-Fi. Keep Funnel and router port forwarding disabled. [Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) |
| Owner sign-in and pairing | Not started | The owner can pair the robot and start a private session. The monitor enforces the pairing for both viewing and control. |
| Browser-based controller | Not started | Open the private HTTPS app from a compatible desktop or mobile browser with tailnet access. An app install or shortcut is optional where supported. |
| Start and end a check-in | Not started | Select **Connect** to start the StackChan camera feed and room audio in the browser. StackChan provides the only video feed. Select **End** to stop streaming and return the robot to standby. |
| Live camera view | Not started | See the dog’s usual spot in the browser. If the feed stalls, the app clearly marks the view as stale. |
| Listen to the room | Not started | Hear StackChan’s microphone in the browser and mute or unmute playback using the **Listen** control. |
| Talk through StackChan | Not started | Select the mic icon once to speak through StackChan’s speaker and again to mute. The icon shows the current mic state. When listening is enabled, room audio stays intelligible while the owner speaks. If mic permission is declined, video, listening, and the joystick still work. |
| Self-centering pan and tilt joystick | Not started | Drag the joystick with touch or a mouse to pan and tilt, including diagonally. On release, it returns to center and the head holds the view. Motion stops if the connection drops. |
| Green live-session lights | Not started | Both side LED strips glow steady green during the live session, regardless of the controller mic state. They turn off when the session ends or disconnects. |
| Away-from-home access | Not started | On a different network with Tailscale active, start a check-in in the browser, view video, listen and speak, and move the head. Repeat from the same private URL after moving StackChan to a second Wi-Fi network. Disconnect Tailscale and confirm the check-in ends and the monitor is unreachable. |
| Connection and power recovery | Not started | A dropped session shows **Reconnecting** or **Offline**, disables the joystick, and mutes the controller mic. Check that locking the controller device also mutes the mic. After StackChan or its Wi-Fi restarts, the owner can connect again with the mic muted. |

## MVP release check

From a browser outside StackChan’s local network, open the monitor over Tailscale, find the dog with the joystick, listen, speak, and end the session. Repeat after moving StackChan to another Wi-Fi network and restarting it. Confirm the same private URL works and the controller mic starts muted. Turn Tailscale off from the remote device and confirm that the monitor page and live session are unreachable.
