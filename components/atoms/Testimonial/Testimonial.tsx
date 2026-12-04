import type { Testimonial as TestimonialData } from "@/lib/content/home";
import "./testimonial.scss";

// A quote in a bordered frame, credited in a mono line.
export default function Testimonial({ quote, name, relationship, source, year }: TestimonialData) {
  return (
    <figure className="jstn-testimonial">
      <blockquote className="jstn-testimonial__quote">“{quote}”</blockquote>
      <figcaption className="jstn-testimonial__credit">
        {name} · {relationship} · {source}, {year}
      </figcaption>
    </figure>
  );
}
