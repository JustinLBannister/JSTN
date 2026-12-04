import Image, { type StaticImageData } from "next/image";
import "./figure.scss";

type FigureProps = {
  /** Leave out until real art exists: the frame then shows `placeholder` in brackets. */
  src?: string | StaticImageData;
  /** A video file to play in the frame instead of an image. */
  video?: string;
  alt?: string;
  label: string;
  note?: string;
  ratio?: "16:9" | "4:3" | "3:4" | "1:1";
  placeholder?: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
};

const ratioClass = { "16:9": null, "4:3": "jstn-figure--four-three", "3:4": "jstn-figure--three-four", "1:1": "jstn-figure--square" };

export default function Figure({
  src,
  video,
  alt = "",
  label,
  note,
  ratio = "16:9",
  placeholder = "Image needed",
  width,
  height,
  sizes,
  priority,
}: FigureProps) {
  return (
    <figure className={["jstn-figure", ratioClass[ratio]].filter(Boolean).join(" ")}>
      {video ? (
        <video className="jstn-figure__image" src={video} controls muted playsInline preload="metadata" aria-label={alt || label} />
      ) : src ? (
        <Image className="jstn-figure__image" src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      ) : (
        <div className="jstn-figure__placeholder" role="img" aria-label={`${label}: image to come`}>
          [{placeholder.toUpperCase()}]
        </div>
      )}
      <figcaption className="jstn-figure__caption">
        <span className="jstn-figure__label">{label}</span>
        {note && <span className="jstn-figure__note">{note}</span>}
      </figcaption>
    </figure>
  );
}
