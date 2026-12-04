import Figure from "@/components/molecules/Figure/Figure";
import type { GalleryShot } from "@/lib/content/projects";
import "./gallery.scss";

type GalleryProps = {
  /** wide: 16:9 screens, about three across. tall: 3:4 phone screens, four across (two on phones). single: one image. */
  layout: "wide" | "tall" | "single";
  shots: GalleryShot[];
};

const layoutClass = { wide: "jstn-gallery--cols-3", tall: "jstn-gallery--cols-4", single: "jstn-gallery--single" };

// TODO(step 10): real screenshots come from the Project gallery field. Until then each shot is a placeholder frame.
export default function Gallery({ layout, shots }: GalleryProps) {
  return (
    <ul className={`jstn-gallery ${layoutClass[layout]}`}>
      {shots.map((shot) => (
        <li key={shot.label} className="jstn-gallery__item">
          <Figure label={shot.label} note="[Screen]" ratio={layout === "tall" ? "3:4" : "16:9"} placeholder="Screenshot needed" />
        </li>
      ))}
    </ul>
  );
}
