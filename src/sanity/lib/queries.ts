export const getAllPostsQuery = `
  *[_type == "post"] {
    title,
    "slug": slug.current,
    "author": author->name,
    body,
    "mainImage": {"url": mainImage.asset->url, "alt": mainImage.alt},
  }
`;
