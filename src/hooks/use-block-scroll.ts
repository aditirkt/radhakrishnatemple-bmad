import { useEffect } from 'react';

export const useBlockScroll = (dependence: boolean) => {
  useEffect(() => {
    if (dependence) {
      document.body.classList.add('block-scroll');
    } else {
      document.body.classList.remove('block-scroll');
    }
  }, [dependence]);
};
