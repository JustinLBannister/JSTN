import Image, { type StaticImageData } from "next/image";
import "./figure.scss";

type FigureProps = {
  src: string | StaticImageData;
  alt: string;
  label: string;
  note?: string;
  square?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
};

export default function Figure({ src, alt, label, note, square, width, height, sizes, priority }: FigureProps) {
  return (
    <figure className={["jstn-figure", square && "jstn-figure--square"].filter(Boolean).join(" ")}>
      <Image className="jstn-figure__image" src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      <figcaption className="jstn-figure__caption">
        <span className="jstn-figure__label">{label}</span>
        {note && <span className="jstn-figure__note">{note}</span>}
      </figcaption>
    </figure>
  );
}
