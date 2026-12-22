import RickRoll from "@/components/cupcake/core/RickRoll";

/**
 * Rendered when `notFound()` is thrown for an unknown `/blogs/<slug>`
 * (see `getBlog` in `@/lib/blogs`). Instead of the generic 404 page,
 * made-up blog slugs get rickrolled — while still returning HTTP 404.
 */
const BlogNotFound = () => {
  return <RickRoll />;
};

export default BlogNotFound;
