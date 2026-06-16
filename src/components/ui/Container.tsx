import { twMerge } from "tailwind-merge";
import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, className }) => {
  return (
    <div
      className={twMerge(
        "mx-auto flex flex-col  p-4 md:px-3 md:py-3",
        className
      )}
    >
      {children}
    </div>
  );
};
export default Container;
