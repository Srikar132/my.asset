import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Plays a paused animation once its trigger reaches `start`.
 *
 * A plain `scrollTrigger: { once: true }` can miss when the page opens already scrolled past the
 * section (browser back button, nav jump, restored scroll), leaving the content hidden.
 * `onRefresh` covers that case: if the start line is already behind us, just play.
 */
export function playOnReach(animation: gsap.core.Animation, trigger: Element, start: string) {
  animation.pause();
  return ScrollTrigger.create({
    trigger,
    start,
    onEnter: () => animation.play(),
    onRefresh: (self) => {
      if (self.progress > 0 || self.isActive) animation.play();
    },
  });
}
