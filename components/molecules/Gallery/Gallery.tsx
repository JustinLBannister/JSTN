import Figure from "@/components/molecules/Figure/Figure";
import type { GalleryShot } from "@/lib/content/projects";
import "./gallery.scss";

type GalleryProps = {
  /** wide: 16:9 screens, about three across. tall: 3:4 phone screens, four across (two on phones). single: one image. */
  layout: "wide" | "tall" | "single";
  shots: GalleryShot[];
  /** The project's name, for alt text. */
  name: string;
};

const layoutClass = { wide: "jstn-gallery--cols-3", tall: "jstn-gallery--cols-4", single: "jstn-gallery--single" };

// TODO(step 10): screenshots come from the Project gallery field. A shot without src shows a placeholder frame.
// Width and height only set the image's intrinsic ratio; the frame crops to the layout's ratio.
const size = { wide: [1920, 1080], tall: [750, 1000], single: [1920, 1080] } as const;
export default function Gallery({ layout, shots, name }: GalleryProps) {
  return (
    <ul className={`jstn-gallery ${layoutClass[layout]}`}>
      {shots.map((shot) => (
        <li key={shot.label} className="jstn-gallery__item">
          <Figure
            src={shot.src}
            video={shot.video}
            alt={shot.src || shot.video ? `${name}: ${shot.label}` : ""}
            width={size[layout][0]}
            height={size[layout][1]}
            sizes={layout === "tall" ? "(min-width: 700px) 25vw, 50vw" : "(min-width: 700px) 33vw, 100vw"}
            label={shot.label}
            note={shot.src || shot.video ? undefined : "[Screen]"}
            ratio={layout === "tall" ? "3:4" : "16:9"}
            placeholder="Screenshot needed"
          />
        </li>
      ))}
    </ul>
  );
}
