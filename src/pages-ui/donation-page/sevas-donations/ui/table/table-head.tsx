import { cn } from "@/utils/tailwind";
import { FC, HTMLAttributes } from "react";

// Directly extend HTMLAttributes<HTMLTableSectionElement> instead of using PropsWithChildren
export const TableHead: FC<HTMLAttributes<HTMLTableSectionElement>> = ({
  children,
  ...rest
}) => {
  return (
    <thead {...rest} className={cn(rest.className)}>
      {children}
    </thead>
  );
};
