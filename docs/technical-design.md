# StackChan Dog Monitor technical design

## Tech stack

| Component | Stack |
| --- | --- |
| StackChan custom firmware (CFW) | To be decided |
| WebRTC server | To be decided |
| Controller single-page app (SPA) | To be decided |

## Connection diagram

```mermaid
flowchart LR
    CFW["StackChan CFW"]
    SPA["Controller SPA<br/>Compatible web browser"]

    subgraph Homelab["Homelab"]
        CADDY["Caddy<br/>dogcam.chico.lat (example)"]
        RTC["WebRTC signaling server<br/>Call setup"]
        CADDY <-->|"Proxies signaling messages"| RTC
    end

    CFW -->|"Session signaling over Tailscale"| CADDY
    SPA -->|"HTTPS app and session signaling over Tailscale"| CADDY
    CFW <-.->|"WebRTC video and audio over Tailscale"| SPA
```

**Call setup.** When the owner selects **Connect**, the signaling server passes messages between the browser and StackChan so they can agree on how to connect. A secure WebSocket through Caddy is one option for sending those messages. [WebRTC signaling](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Signaling_and_video_calling)

**Live call.** WebRTC carries video from StackChan to the controller browser and audio in both directions. The dotted line shows the direct connection we’ll test first. If direct media falls short, the homelab can host a private media relay on the tailnet.

**Joystick.** We can send commands through a WebRTC data channel or through the signaling server. The control transport is still open. [WebRTC data channels](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Using_data_channels)
