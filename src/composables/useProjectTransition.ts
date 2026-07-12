import { ref, watch } from "vue";
import { isOverlayRoute } from "./useRouteObserver";

export const ROUTE_TRANSITION_DURATION = 500;
export const isTransitioning = ref(false);

let timeout: ReturnType<typeof setTimeout> | null = null;

export const useProjectTransition = () => {
  watch(isOverlayRoute, (isOverlay, wasOverlay, onInvalidate) => {
    // if neither entering nor leaving an overlay → do nothing
    const entering = !wasOverlay && isOverlay;
    const leaving = wasOverlay && !isOverlay;

    if (!entering && !leaving) return;

    // clear old timeout
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }

    isTransitioning.value = true;

    timeout = setTimeout(() => {
      isTransitioning.value = false;
      timeout = null;
    }, ROUTE_TRANSITION_DURATION);

    onInvalidate(() => {
      if (timeout) clearTimeout(timeout);
    });
  });

  return { isTransitioning };
};
