import { onBeforeUnmount, ref } from "vue";

function fallbackCopy(text: string): boolean {
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
  document.body.append(field);
  field.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  field.remove();
  return ok;
}

export function useCopy() {
  const copied = ref(false);
  let timer: number | undefined;

  async function copy(text: string) {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) ok = fallbackCopy(text);
    copied.value = ok;
    window.clearTimeout(timer);
    if (ok) timer = window.setTimeout(() => (copied.value = false), 1800);
    return ok;
  }

  onBeforeUnmount(() => window.clearTimeout(timer));

  return { copied, copy };
}
