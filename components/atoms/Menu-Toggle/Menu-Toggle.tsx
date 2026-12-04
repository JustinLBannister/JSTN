import "./menu-toggle.scss";

type MenuToggleProps = { open: boolean; controls: string; onToggle: () => void; /** Keep it visible at every width (styleguide). */ always?: boolean };

export default function MenuToggle({ open, controls, onToggle, always }: MenuToggleProps) {
  return (
    <button
      type="button"
      className={["jstn-menu-toggle", open && "jstn-menu-toggle--open", always && "jstn-menu-toggle--always"].filter(Boolean).join(" ")}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
    >
      <span className="jstn-menu-toggle__bar" />
      <span className="jstn-menu-toggle__bar" />
      <span className="jstn-menu-toggle__bar" />
    </button>
  );
}
