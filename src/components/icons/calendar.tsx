// CalendarIcon.tsx
import { FC, SVGProps } from 'react';

interface CalendarIconProps extends SVGProps<SVGSVGElement> {
  className?: string;
}

export const CalendarIcon: FC<CalendarIconProps> = ({ className = '', ...props }) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M6.66667 5.00001V3.33334M13.3333 5.00001V3.33334M5.00001 8.33334H15M3.33334 16.6667H16.6667C17.1087 16.6667 17.5326 16.4911 17.8452 16.1785C18.1578 15.866 18.3333 15.442 18.3333 15V5.00001C18.3333 4.55798 18.1578 4.13405 17.8452 3.8215C17.5326 3.50894 17.1087 3.33334 16.6667 3.33334H3.33334C2.89131 3.33334 2.46739 3.50894 2.15483 3.8215C1.84227 4.13405 1.66667 4.55798 1.66667 5.00001V15C1.66667 15.442 1.84227 15.866 2.15483 16.1785C2.46739 16.4911 2.89131 16.6667 3.33334 16.6667Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
