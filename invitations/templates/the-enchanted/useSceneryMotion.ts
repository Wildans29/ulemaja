import { useEffect, useRef } from "react";

/** Smooth only while the input is changing; stop listening when the scene leaves view. */
export function useSceneryMotion() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, active = false, frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0, measure = true;
    function tick() {
      frame = 0;
      if (!active || !node) return;
      if (measure) {
        const rect = node.getBoundingClientRect();
        targetY = Math.max(-1, Math.min(1, (innerHeight - rect.height - 2 * rect.top) / (innerHeight + rect.height)));
        measure = false;
      }
      x += (targetX - x) * .16;
      y += (targetY - y) * .16;
      node.style.setProperty("--drift", x.toFixed(3));
      node.style.setProperty("--rise", y.toFixed(3));
      if (Math.abs(targetX-x) + Math.abs(targetY-y) > .002) frame = requestAnimationFrame(tick);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(tick); }
    function scroll() { measure = true; schedule(); }
    function move(e:PointerEvent) {
      if (e.pointerType !== "mouse") return;
      targetX = 2 * e.clientX / innerWidth - 1;
      schedule();
    }
    function stop() {
      window.removeEventListener("pointermove",move);
      window.removeEventListener("scroll",scroll,true);
      window.removeEventListener("resize",scroll);
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function sync() {
      const next = visible && !document.hidden && !reduce.matches;
      node!.toggleAttribute("data-paused", !next);
      if (active === next) return;
      active = next;
      if (!active) { stop(); return; }
      window.addEventListener("pointermove",move,{passive:true});
      window.addEventListener("scroll",scroll,{passive:true,capture:true});
      window.addEventListener("resize",scroll);
      scroll();
    }
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting;
      sync();
    });
    observer?.observe(node);
    sync();
    document.addEventListener("visibilitychange",sync);
    reduce.addEventListener("change",sync);
    return () => {
      stop(); observer?.disconnect();
      document.removeEventListener("visibilitychange",sync);
      reduce.removeEventListener("change",sync);
    };
  },[]);
  return ref;
}
