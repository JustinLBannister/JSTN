/**
 * Minimal WPGraphQL client. Pages use static data until step 10 of
 * docs/Build-Order.md, when queries replace it.
 */

const endpoint =
  process.env.WORDPRESS_GRAPHQL_URL ||
  (process.env.WORDPRESS_URL ? `${process.env.WORDPRESS_URL.replace(/\/$/, "")}/graphql` : "");

type GraphQLResponse<T> = { data?: T; errors?: { message: string }[] };

export async function wpQuery<T>(
  query: string,
  variables: Record<string, unknown> = {},
  { revalidate = 300, tags = [] as string[] } = {},
): Promise<T> {
  if (!endpoint) {
    throw new Error("WordPress is not configured: set WORDPRESS_URL or WORDPRESS_GRAPHQL_URL.");
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate, tags },
  });

  if (!res.ok) {
    throw new Error(`WPGraphQL request failed: ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as GraphQLResponse<T>;
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }
  return json.data as T;
}
