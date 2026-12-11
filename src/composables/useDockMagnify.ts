import { onBeforeUnmount, onMounted, ref, type Ref } from "vue";

interface DockOptions {
  itemSelector?: string;
  maxScale?: number;
  reach?: number;
  spread?: number;
  lift?: number;
}

// Port of the dock magnification from the previous React site.
export function useDockMagnify(container: Ref<HTMLElement | null>, options: DockOptions = {}) {
  const { itemSelector = "[data-dock-index]", maxScale = 0.32, reach = 190, spread = 54, lift = 37.5 } = options;
  const active = ref(-1);

  let cleanup = () => {};

  onMounted(() => {
    const element = container.value;
    if (!element) return;
    const items = [...element.querySelectorAll<HTMLElement>(itemSelector)];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const states = items.map(() => ({ scale: 1, lift: 0, shift: 0 }));
    let pointerX: number | null = null;
    let focused = -1;
    let frame = 0;
    let last = 0;
    let centers: number[] = [];

    const indexOf = (target: EventTarget | null) => {
      const item = (target as HTMLElement | null)?.closest<HTMLElement>(itemSelector);
      return item ? items.indexOf(item) : -1;
    };

    const getCenters = () => {
      const left = element.getBoundingClientRect().left;
      return items.map((item) => left + item.offsetLeft + item.offsetWidth / 2);
    };

    const animate = (time: number) => {
      frame = 0;
      const elapsed = last ? Math.min(40, time - last) : 16.67;
      last = time;
      const blend = 1 - Math.exp(-elapsed / 52);
      if (!centers.length) centers = getCenters();
      const target = pointerX ?? (focused >= 0 ? centers[focused] : null);
      const scales = centers.map((center) => {
        const distance = target === null ? Infinity : Math.abs(center - target);
        const influence = distance < reach ? Math.exp(-(distance ** 2) / (2 * spread ** 2)) : 0;
        return !reduced.matches && hover.matches ? 1 + maxScale * influence : 1;
      });
      const extra = scales.map((scale, index) => (scale - 1) * items[index].offsetWidth);
      const total = extra.reduce((sum, value) => sum + value, 0);
      let leftExtra = 0;
      let unsettled = false;
      items.forEach((item, index) => {
        const state = states[index];
        const scale = scales[index];
        const targets = { scale, lift: -lift * (scale - 1), shift: (2 * leftExtra + extra[index] - total) / 2 };
        leftExtra += extra[index];
        (["scale", "lift", "shift"] as const).forEach((key) => {
          const delta = targets[key] - state[key];
          state[key] = reduced.matches || Math.abs(delta) < 0.002 ? targets[key] : state[key] + delta * blend;
          if (Math.abs(targets[key] - state[key]) > 0.002) unsettled = true;
        });
        item.style.transform = `translate(${state.shift.toFixed(3)}px, ${state.lift.toFixed(3)}px) scale(${state.scale.toFixed(4)})`;
      });
      if (unsettled) frame = requestAnimationFrame(animate);
      else last = 0;
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX = event.clientX;
      const index = indexOf(event.target);
      if (index >= 0) active.value = index;
      queue();
    };
    const leave = () => {
      pointerX = null;
      active.value = focused;
      queue();
    };
    const focusIn = (event: FocusEvent) => {
      const index = indexOf(event.target);
      if (index < 0) return;
      focused = index;
      pointerX = null;
      active.value = index;
      queue();
    };
    const focusOut = (event: FocusEvent) => {
      if (indexOf(event.relatedTarget) >= 0) return;
      focused = -1;
      if (pointerX === null) active.value = -1;
      queue();
    };
    const resize = () => {
      centers = [];
      queue();
    };

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);
    element.addEventListener("focusin", focusIn);
    element.addEventListener("focusout", focusOut);
    window.addEventListener("resize", resize);

    cleanup = () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("focusin", focusIn);
      element.removeEventListener("focusout", focusOut);
      window.removeEventListener("resize", resize);
      if (frame) cancelAnimationFrame(frame);
    };
  });

  onBeforeUnmount(() => cleanup());

  return { active };
}
