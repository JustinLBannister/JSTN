"use client";

import { useState } from "react";
import Button from "@/components/atoms/Button/Button";
import MenuToggle from "@/components/atoms/Menu-Toggle/Menu-Toggle";
import Modal from "@/components/organisms/Modal/Modal";

// Styleguide-only wrappers for components that need state from a parent.

export function MenuToggleDemo() {
  const [open, setOpen] = useState(false);
  return <MenuToggle open={open} controls="sg-menu" onToggle={() => setOpen(!open)} always />;
}

export function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" variant="outline" onClick={() => setOpen(true)}>
        Open an empty modal
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} eyebrow="Modal · specimen" title="Modal">
        <p className="jstn-prose">The shell only: eyebrow, title, close button and body. Escape or the backdrop closes it.</p>
      </Modal>
    </>
  );
}
