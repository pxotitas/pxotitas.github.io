// A blind that is pulled down over the page and rolled back up. The bottom edge
// bends while it moves, like fabric lagging behind, and settles flat when it stops.
export const CURTAIN_KEY = "pxotitas:curtain";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const bend = (px: number) => `0 0 50% 50% / 0 0 ${px}px ${px}px`;

let curtain: HTMLDivElement | null = null;

function ensure(): HTMLDivElement {
  if (curtain) return curtain;
  curtain = document.createElement("div");
  curtain.className = "curtain";
  curtain.setAttribute("aria-hidden", "true");
  document.body.append(curtain);
  return curtain;
}

async function play(keyframes: Keyframe[], duration: number, easing: string) {
  const element = ensure();
  const animation = element.animate(keyframes, { duration, easing, fill: "forwards" });
  await animation.finished;
  animation.commitStyles();
  animation.cancel();
}

export async function cover(tone?: "light" | "dark") {
  const element = ensure();
  if (tone) element.dataset.tone = tone;
  else delete element.dataset.tone;
  if (reduced()) {
    element.style.transform = "translateY(0)";
    return;
  }
  await play(
    [
      { transform: "translateY(calc(-100% - 80px))", borderRadius: bend(0) },
      { transform: "translateY(-55%)", borderRadius: bend(420), offset: 0.5 },
      { transform: "translateY(-12%)", borderRadius: bend(220), offset: 0.82 },
      { transform: "translateY(0)", borderRadius: bend(0) },
    ],
    520,
    "cubic-bezier(0.4, 0, 0.6, 1)",
  );
}

export async function reveal() {
  const element = ensure();
  if (reduced()) {
    element.style.transform = "translateY(calc(-100% - 80px))";
    return;
  }
  await play(
    [
      { transform: "translateY(0)", borderRadius: bend(0) },
      { transform: "translateY(-30%)", borderRadius: bend(380), offset: 0.3 },
      { transform: "translateY(-70%)", borderRadius: bend(460), offset: 0.65 },
      { transform: "translateY(calc(-100% - 80px))", borderRadius: bend(200) },
    ],
    680,
    "cubic-bezier(0.3, 0, 0.1, 1)",
  );
}

export async function swapBehindCurtain(change: () => void, tone?: "light" | "dark") {
  await cover(tone);
  change();
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await reveal();
  delete ensure().dataset.tone;
}

function shouldIntercept(event: MouseEvent, link: HTMLAnchorElement) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  if (link.target && link.target !== "_self") return false;
  if (link.hasAttribute("download")) return false;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin) return false;
  if (url.pathname === location.pathname && url.hash) return false;
  return true;
}

export function initCurtain() {
  const element = ensure();
  const root = document.documentElement;

  if (root.classList.contains("curtain-pending")) {
    element.style.transform = "translateY(0)";
    root.classList.replace("curtain-pending", "curtain-in");
    requestAnimationFrame(() => void reveal());
  } else {
    element.style.transform = "translateY(calc(-100% - 80px))";
  }

  document.addEventListener("click", async (event) => {
    const link = (event.target as HTMLElement | null)?.closest("a");
    if (!link || !shouldIntercept(event, link)) return;
    event.preventDefault();
    const href = link.href;
    if (reduced()) {
      location.href = href;
      return;
    }
    try {
      sessionStorage.setItem(CURTAIN_KEY, "1");
    } catch {
      location.href = href;
      return;
    }
    await cover();
    location.href = href;
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) element.style.transform = "translateY(calc(-100% - 80px))";
  });
}
