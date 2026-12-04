import { TagList } from "@/components/atoms/Tag/Tag";
import TextLink from "@/components/atoms/Text-Link/Text-Link";
import type { ServicePackage } from "@/lib/content/services";
import "./package-row.scss";

export default function PackageRow({ pkg, index }: { pkg: ServicePackage; index: number }) {
  return (
    <li id={pkg.slug} className="jstn-package-row">
      <div className="jstn-package-row__head">
        <div className="jstn-package-row__meta">
          <span>&gt; pkg_{String(index + 1).padStart(2, "0")}</span>
          <span>{pkg.priceTier}</span>
        </div>
        <h3 className="jstn-package-row__title">{pkg.title}</h3>
      </div>
      <div className="jstn-package-row__body">
        <p className="jstn-package-row__text">{pkg.description}</p>
        <TagList items={pkg.inclusions} label={`${pkg.title} includes`} />
        <div className="jstn-package-row__more">
          <TextLink href="/contact">Learn more</TextLink>
        </div>
      </div>
    </li>
  );
}

export function PackageList({ packages }: { packages: ServicePackage[] }) {
  return (
    <ul className="jstn-package-list">
      {packages.map((pkg, index) => (
        <PackageRow key={pkg.slug} pkg={pkg} index={index} />
      ))}
    </ul>
  );
}
