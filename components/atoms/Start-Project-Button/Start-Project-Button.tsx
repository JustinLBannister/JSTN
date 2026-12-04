"use client";

import Button from "@/components/atoms/Button/Button";
import { openStartProject } from "@/lib/forms";

type StartProjectButtonProps = { children?: React.ReactNode; block?: boolean; size?: "sm"; className?: string };

// "Start a project": opens the modal. Without JavaScript it is a plain link to /contact.
export default function StartProjectButton({ children = "Start a project", ...rest }: StartProjectButtonProps) {
  return (
    <Button
      href="/contact"
      {...rest}
      onClickLink={(event) => {
        event.preventDefault();
        openStartProject();
      }}
    >
      {children}
    </Button>
  );
}
