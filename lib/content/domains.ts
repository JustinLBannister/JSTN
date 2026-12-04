/**
 * Domains for sale, copied from justinlbannister.com/domains (Justin, 2026-12-04).
 * Replaced by a WordPress query in step 10.
 */

export type DomainListing = { name: string; /** Price in US dollars. */ price: number };

export const domains: DomainListing[] = [{ name: "iphilstrong.com", price: 4781.29 }];

export const domainsPage = {
  note: "Domains for sale",
  statement:
    "Below you’re able to purchase the domain/s I own. If you’d also like those domain/s developed into a site please let me know.",
};

export const purchaseComplete = {
  statement: "I’ll be in touch about the transfer of your domain shortly.",
};

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
