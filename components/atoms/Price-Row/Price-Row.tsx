import "./price-row.scss";

type PriceRowProps = { label: string; amount: string };

// A read-only price: mono label above a framed "Price ... $125.00" row.
export default function PriceRow({ label, amount }: PriceRowProps) {
  return (
    <div className="jstn-price-row">
      <p className="jstn-price-row__label">{label}</p>
      <p className="jstn-price-row__box">
        <span className="jstn-price-row__key">Price</span>
        <span className="jstn-price-row__amount">{amount}</span>
      </p>
    </div>
  );
}
