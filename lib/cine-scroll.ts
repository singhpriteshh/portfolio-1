import { ScrollTrigger } from "gsap/ScrollTrigger";

export const pins: Record<string, { st: ScrollTrigger; story: number }> = {};

/** Pins `inner` for `storyVh` screens of story plus (optionally) 1.26 screens in which the next section (and its curve) rises over it. */
export function pinSection(id: string, sec: HTMLElement, inner: HTMLElement, storyVh: number, rise = true) {
  const st = ScrollTrigger.create({
    id,
    trigger: sec,
    start: "top top",
    end: () => `+=${storyVh * window.innerHeight + (rise ? window.innerHeight * 1.26 : 0)}`,
    pin: inner,
    pinSpacing: true,
    invalidateOnRefresh: true,
  });
  pins[id] = { st, story: storyVh };
  return st;
}

/** Scrubbed trigger covering only the story part of a pinned section. */
export function storyTrigger(sec: HTMLElement, storyVh: number, vars: ScrollTrigger.Vars = {}) {
  return {
    trigger: sec,
    start: "top top",
    end: () => `+=${storyVh * window.innerHeight}`,
    invalidateOnRefresh: true,
    ...vars,
  } as ScrollTrigger.Vars;
}
