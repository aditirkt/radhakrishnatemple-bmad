'use client';

import { useEffect, useState } from 'react';

export const useBreakpoint = (breakpoint?: number) => {
  const [windowWidth, setWindowWidth] = useState(0);
  const [breakpointWidth, setBreakpointWidth] = useState(breakpoint || 768);

  const handleWindowResize = () => {
    setWindowWidth(window.innerWidth);
  };

  useEffect(() => {
    setBreakpointWidth(breakpoint || 768);
  }, [breakpoint]);

  useEffect(() => {
    handleWindowResize();
    window.addEventListener('resize', handleWindowResize);
    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  }, []);

  return !!windowWidth && windowWidth <= breakpointWidth;
};
