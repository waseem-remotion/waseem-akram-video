# Local project recordings

These MP4s record the actual locally rendered sites, including their animations.
They are embedded media, so the Remotion preview and export do not require any
Next.js preview servers to remain running.

| Clip | Original project |
| --- | --- |
| veyra.mp4 | veyra-app |
| avenor.mp4 | avenor-app |
| monivo.mp4 | monivo-app |
| nortera.mp4 | nortera-app |
| orvane.mp4 | orvane-app |
| relayvo.mp4 | relayvo-app |
| waseem.mp4 | toms-app |
| vertora-opening-desktop.mp4 | html section/vertora-hero — 1440×1000, animation starts at 0ms |
| vertora-opening-tablet.mp4 | html section/vertora-hero — 820×1180, animation starts at 0ms |
| vertora-opening-mobile.mp4 | html section/vertora-hero — 390×844, animation starts at 0ms |

The six project clips scroll through each landing page in a two-column,
three-row grid. Vertora appears separately in the responsive-device scene,
using recordings from the start of its native opening animation. All three devices
show the same site, captured at its actual desktop, tablet and mobile breakpoints.

`waseem-portrait-9x16.jpg` is a full 540×960 viewport capture for the faint search
background. The website reveal uses `waseem-stable.jpg` and its matching hover
capture. Only the frame-driven cursor and button feedback move, so pointer ripple
and camera zoom cannot shift the page. The button's hover geometry is identical.
The original site files are not modified.

`inspection/capture-projects.cjs` recreates the clips. Each JSON file records the
source, viewport, scroll positions and browser errors collected during capture.
`inspection/capture-refinements.cjs` recreates the current 9:16, stable hover,
opening animation and mobile features assets. Use `--mobile-only` to recapture
just the mobile section. The uploaded portrait is used separately in the outro.
