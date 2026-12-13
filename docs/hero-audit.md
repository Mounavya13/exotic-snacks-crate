# Hero audit and animation

## Reproduction of the original behavior

The earlier implementation registered ScrollTrigger and ran a scrubbed GSAP timeline. The trigger range was `top top` through `bottom 40%`, with no pin or pin spacing. The page left the hero at the same time its main products translated upward. The animation completed partly off-screen.

| Prior desktop scrollY | Hero top | Lead product top | Pin spacers |
| ---: | ---: | ---: | ---: |
| 0 | 0 px | 257 px | 0 |
| 150 | -150 px | 73 px | 0 |
| 300 | -300 px | -106 px | 0 |
| 450 | -450 px | -282 px | 0 |
| 600 | -600 px | -445 px | 0 |

Computed transforms changed on desktop and mobile. The lead mobile product also crossed above the viewport by approximately 450 px of scroll. Registration succeeded and no runtime error appeared. The absence of pinning and the movement direction were the visible causes. During Phase 2 testing, Lenis could also overwrite a native position seek while a wheel ease was still active. The final implementation uses native scroll input and direct ScrollTrigger scrubbing to keep the timeline and browser history aligned.

## Final stages

1. At rest, the cosmic environment, original wooden mascot, recognizable products, and editorial headline form the composition.
2. The star field and colored lighting begin to drift at different rates. The mascot moves independently and the opening headline gives way.
3. Six product layers travel out on staggered paths with individual translation, rotation and scale.
4. The second headline and the separated package composition resolve within the pinned viewport.
5. The composition lifts slightly. ScrollTrigger releases the hero and the product marquee follows immediately.

Desktop pins for about 118% of viewport height. Mobile uses about 78% with smaller displacement and native scrolling. Reduced motion keeps the initial complete artwork and removes the pin spacer and looping marquee. The timeline belongs to the home route, and its GSAP context reverts on navigation, preference changes and breakpoint changes.

## Evidence

- [0%](screenshots/hero/progress-000.jpg) · [25%](screenshots/hero/progress-025.jpg) · [50%](screenshots/hero/progress-050.jpg) · [75%](screenshots/hero/progress-075.jpg) · [100%](screenshots/hero/progress-100.jpg)
- [Playwright recording of forward and reverse scrolling](screenshots/hero/scroll-forward-reverse.webm)
- Desktop and mobile test the viewport position, product displacement, reverse position and static reduced-motion composition. Desktop also verifies release into the marquee and reconstruction after leaving, returning and refreshing.

