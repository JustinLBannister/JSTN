# Motion

Easing for everything unless noted: `var(--ease)`, which is `cubic-bezier(0.6, 0, 0.2, 1)`.
All motion is switched off under `prefers-reduced-motion: reduce`.

| Where | Trigger | What happens | Duration |
|---|---|---|---|
| Main-Nav link | hover, focus | Label goes from muted to foreground. A 1px underline scales in from the left. | color 0.2s, underline 0.3s |
| Main-Nav chevron | hover, focus | Rotates 180 degrees | 0.25s |
| Nav-Dropdown | parent hover, focus-within | Panel fades in and moves down 8px into place. Rows fade and rise 6px, staggered 40ms each. | panel 0.2s fade, 0.3s move |
| Nav-Dropdown row | hover, focus | Background to `--color-hover`. Crimson stop scales in after the word. Arrow slides in from the left at the right edge. | 0.15 to 0.25s |
| Button (primary) | hover, focus | Crimson wipes across from the left (`scaleX` 0 to 1, origin left). Label and arrow turn white. Arrow nudges 3px right. The arrow is always visible. | wipe 0.35s |
| Menu-Toggle | tap | Three bars fold into an X: top and bottom rotate 45 degrees to the centre, middle fades out. | 0.3s |
| Mobile-Menu | toggle | Panel fades in and settles 12px down, below the header (the header stays put). Rows fade and rise 10px, staggered 50ms. | 0.25s fade, 0.35s move |
| Mobile-Menu row | press | Background to `--color-hover`. Crimson stop scales in after the word. | 0.15s |
| Mobile-Menu sub-list | tap Services or Projects | Opens in place by animating `grid-template-rows` from `0fr` to `1fr`. The plus icon's vertical bar scales to zero (plus becomes minus). | 0.35s |
| Mobile "Start a project" | press | Same crimson wipe as the desktop button | 0.35s |
| Progress-Ruler | scroll | Ticks behind the marker switch to foreground color. A crimson square and a percentage sit under the ruler at the current position, square to the right of the number. | follows scroll |
| Brand-Grid | sort toggle | Switches between category rows and one A to Z grid. No animation specified. | none |
| Wordmark intro | page load (optional) | JUSTIN holds, U and I fade out, J S T N slide together, the crimson stop fades in after the N. | hold 1.4s, fade 0.7s, slide 0.4s, stop 0.7s |

Working CSS for the first eight rows is in `reference/exemplars/`.
