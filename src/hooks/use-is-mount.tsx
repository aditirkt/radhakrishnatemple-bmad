import { useEffect, useState } from 'react';

export const useIsMount = () => {
  const [isMount, setIsMount] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsMount(true);
    }, 300);

    return () => {
      clearTimeout(timeoutId);
      setIsMount(false);
    };
  }, []);

  return isMount;
};
