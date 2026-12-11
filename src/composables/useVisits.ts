import { onMounted, ref } from "vue";

const COUNT_KEY = "pxotitas:visits";
const SESSION_KEY = "pxotitas:counted";

export function useVisits() {
  const visits = ref(0);

  onMounted(() => {
    try {
      let count = Number(localStorage.getItem(COUNT_KEY) ?? "0") || 0;
      if (!sessionStorage.getItem(SESSION_KEY)) {
        count += 1;
        localStorage.setItem(COUNT_KEY, String(count));
        sessionStorage.setItem(SESSION_KEY, "1");
      }
      visits.value = Math.max(count, 1);
    } catch {
      visits.value = 1;
    }
  });

  return { visits };
}
