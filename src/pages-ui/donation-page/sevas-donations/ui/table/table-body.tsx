import { cn } from "@/utils/tailwind";
import { FC, HTMLAttributes, PropsWithChildren } from "react";

interface CustomTableBodyProps
  extends PropsWithChildren<HTMLAttributes<HTMLTableSectionElement>> {
  customClass?: string; // Add any custom properties you need
}

export const TableBody: FC<CustomTableBodyProps> = ({
  children,
  customClass,
  ...rest
}) => {
  return (
    <tbody {...rest} className={cn(customClass, rest.className)}>
      {children}
    </tbody>
  );
};
