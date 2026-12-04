import type { ServicePackage } from "@/lib/content/services";
import "./package-card.scss";

// The short form of a service package (homepage). Package-Row is the long form on Services.
export default function PackageCard({ pkg, index }: { pkg: ServicePackage; index: number }) {
  return (
    <div className="jstn-package-card">
      <p className="jstn-package-card__meta">
        <span>&gt; pkg_{String(index + 1).padStart(2, "0")}</span>
        <span>{pkg.priceTier}</span>
      </p>
      <h3 className="jstn-package-card__title">{pkg.title}</h3>
      <p className="jstn-package-card__body">{pkg.shortDescription ?? pkg.description}</p>
    </div>
  );
}

export function PackageCardGrid({ packages }: { packages: ServicePackage[] }) {
  return (
    <ul className="jstn-package-card-grid">
      {packages.map((pkg, index) => (
        <li key={pkg.slug}>
          <PackageCard pkg={pkg} index={index} />
        </li>
      ))}
    </ul>
  );
}
