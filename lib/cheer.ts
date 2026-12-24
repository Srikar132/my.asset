import { gsap } from "gsap";

const COLORS = ["var(--color-brand)", "#ffffff", "#f5f5f3", "#ffd166", "#f06292"];
const PIECES_PER_SIDE = 60;

/** Confetti from both bottom corners. Returns a cleanup that removes it early. */
export function cheer() {
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:200";
  document.body.appendChild(layer);

  const { innerWidth: width, innerHeight: height } = window;
  const timeline = gsap.timeline({ onComplete: () => layer.remove() });

  for (let i = 0; i < PIECES_PER_SIDE * 2; i++) {
    const fromLeft = i < PIECES_PER_SIDE;
    const piece = document.createElement("span");
    piece.style.cssText = `position:absolute;left:0;top:0;width:8px;height:${gsap.utils.random(8, 16)}px;border-radius:2px;background:${COLORS[i % COLORS.length]}`;
    layer.appendChild(piece);

    const startX = fromLeft ? 0 : width;
    const reach = gsap.utils.random(0.05, 0.7) * width * (fromLeft ? 1 : -1);
    const peak = height * gsap.utils.random(0.1, 0.6);
    const rise = gsap.utils.random(0.7, 1.1);
    const fall = gsap.utils.random(1.4, 2.4);
    const delay = gsap.utils.random(0, 0.25);

    gsap.set(piece, { x: startX, y: height });
    timeline
      .to(piece, { x: startX + reach, duration: rise + fall, ease: "power2.out" }, delay)
      .to(piece, { y: peak, duration: rise, ease: "power3.out" }, delay)
      .to(piece, { y: height + 30, duration: fall, ease: "power1.in" }, delay + rise)
      .to(piece, { rotation: gsap.utils.random(-720, 720), rotationX: gsap.utils.random(-720, 720), duration: rise + fall, ease: "none" }, delay);
  }

  return () => {
    timeline.kill();
    layer.remove();
  };
}
