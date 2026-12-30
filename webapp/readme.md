# StackChan Dog Monitor web app

The controller is a mobile-first, browser-based single-page app (SPA) for viewing the live camera, listening and talking, and moving StackChan’s head. See the [product design](../docs/product-design.md) and [system technical design](../docs/technical-design.md).

## Local development

From `webapp`, run `npm ci` and `npm run dev`. Open the URL Vite prints to see the controller with a sample camera image and inactive controls. The joystick sits below the camera on phones and overlays it from 768 px upward.

Run `npm run build` for a production build. To check the responsive layout in Chromium, run `npx playwright install chromium` once, then run `npm run test:e2e`.

## Tech stack

| Area | Choice | Purpose |
| --- | --- | --- |
| Frontend | React and TypeScript | Build the controller SPA. |
| Dev server and build | Vite | Run the app locally and build it for deployment. |
| Unit tests | Vitest | Test session state transitions, microphone state, and joystick command mapping. |
| End-to-end tests | Playwright | Test connecting, using the controls, and ending a check-in in the browser. Include mobile viewport and touch coverage. |
| UI components | Mantine (`@mantine/core`) | Use styled components and responsive layout primitives for the monitor screen. |

## UI components

Mantine fits the first release because the main interaction is a single check-in screen. Use `Stack` and `Group` to arrange the camera and controls, `Button` for Connect and End, and `Badge` and `Alert` for connection status and errors. Start with Mantine’s default theme and keep custom styling low priority. Give the audio controls clear labels and comfortable touch targets. [Mantine Vite setup](https://mantine.dev/getting-started/?g=vite) · [Mantine components](https://mantine.dev/core/app-shell/)

Use the browser’s `<video>` element for the camera feed. Evaluate an existing joystick component for touch and mouse dragging, diagonal movement, and return to center on release.

Use Playwright’s mobile device emulation for layout and touch checks. Verify microphone permissions, live media, and joystick behavior on real phones as part of the MVP release check. [Playwright emulation](https://playwright.dev/docs/emulation)
