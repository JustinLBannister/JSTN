import { TagList } from "@/components/atoms/Tag/Tag";
import type { Offer } from "@/lib/content/services";
import "./offer-card.scss";

export default function OfferCard({ offer }: { offer: Offer }) {
  return (
    <li className="jstn-offer-card">
      <p className="jstn-offer-card__price">{offer.price}</p>
      <h3 className="jstn-offer-card__title">{offer.title}</h3>
      <p className="jstn-offer-card__body">{offer.description}</p>
      {offer.inclusions && <TagList items={offer.inclusions} label={`${offer.title} includes`} />}
    </li>
  );
}

export function OfferGrid({ offers }: { offers: Offer[] }) {
  return (
    <ul className="jstn-offer-grid">
      {offers.map((offer) => (
        <OfferCard key={offer.title} offer={offer} />
      ))}
    </ul>
  );
}
