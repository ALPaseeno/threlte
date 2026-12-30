---
'@threlte/extras': patch
---

`<Resize>`: stop resizing after the first frame. Before, it resized and rendered on every frame, and called `window.stop()` each time, which cancelled requests that were still loading. Use `auto` to resize when children are added later.
