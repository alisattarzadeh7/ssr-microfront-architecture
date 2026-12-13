import { ref } from 'vue';
import sleep from '@/utils/sleep.ts';

const useElementAttachedToDom = (selector: string, containerSelector?: string) => {
  if (typeof window !== 'undefined') {
    const mainContainer = document.querySelector(containerSelector || 'body');
    const isInDOM = ref(false);
    const observer = new MutationObserver(() => {
      const exists = document.querySelector(selector);

      if (exists && !isInDOM.value) {
        isInDOM.value = true;
      }

      if (!exists && isInDOM.value) {
        isInDOM.value = false;
      }
    });

    if (mainContainer)
      observer.observe(mainContainer, {
        childList: true, // watch direct children
        subtree: true, // watch all descendants
      });

    if (document.querySelector(selector)) {
      isInDOM.value = true;
    }

    return { isInDOM };
  }

  return {
    isInDOM: false,
  };
};

export default useElementAttachedToDom;
