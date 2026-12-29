# Blog Authoring & Tagging Rules

## Related Blogs & Tagging
- `getRelatedBlogs` in [`src/lib/blogs.tsx`](../../src/lib/blogs.tsx) ranks related posts by the number of shared case-insensitive `tags` (excluding `alt` posts).
- **Rickroll Rule:** Any blog post that contains a Rickroll link (such as `/blogs/feature-flags` or any non-existent slug that triggers `not-found.tsx` -> `<RickRoll />`) **must** include the `rickroll` tag so that [`how-i-built-the-rickroll.mdx`](./content/how-i-built-the-rickroll.mdx) appears in its **Related Blogs** section.

## Alt Blogs
- Alt versions of a main post must set `alt: "<main-slug>"` in their frontmatter.
- Alt posts are excluded from the main `/blogs` listing and `getRelatedBlogs`, and are surfaced via the Alt/Main switcher on the blog detail page.

## Cover Images
- All blog cover images in `public/blogs/cover-images/` must be `.webp`.
