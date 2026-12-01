---
"tempest.games": patch
---

Render Tempest's browser frontend with @atom.io/spa, including account flows, Carbiter, realtime rooms, and HEXIOM's animated interface and Three.js board. Preserve the original board colors, text rendering, high-DPI sharpness, shared layout transitions, turn banner, and camera spring, and anchor the account popover through SPA's Floating UI integration. Use the SPA entry point from @atom.io/devtools and the published @atom.io/realtime/spa bindings while keeping React email rendering on the server.

Initialize authenticated usernames before mounting room services so host permissions are available immediately after sign-in.

Keep the Three canvas, WebGL context, camera controls, and surrounding UI mounted when editing imported board components. Preserve persistent application state during component hot reloads and apply form submission and focus work after the updated DOM is committed.
