import { ArrowLeft, Calendar, Clock, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { BlogListItem, ExplainDropdown } from "@/components";
import { Badge } from "@/components/ui/badge";
import {
  TypographyH1,
  TypographyH2,
  TypographyP,
} from "@/components/ui/typography";
import { blogExists, getAltBlogs, getBlog, getRelatedBlogs } from "@/lib/blogs";
import { timeSinceOrDate } from "@/lib/utils";

interface BlogDetailParams {
  params: Promise<{ slug: string }>;
}

export const generateMetadata = async ({
  params,
}: BlogDetailParams): Promise<Metadata> => {
  const slug = (await params).slug;

  // Unknown slugs fall through to the segment's `not-found.tsx` (the rickroll)
  // during page render — throwing `notFound()` here would render the root
  // 404 page instead, because the page tree hasn't started yet.
  if (!(await blogExists(slug))) {
    return {};
  }

  const { compiledMDX } = await getBlog(slug);
  const { title, description, date, image, tags } = compiledMDX.frontmatter;

  const baseUrl = (
    process.env.NEXT_PUBLIC_APP_URL ?? "https://karume.vercel.app"
  ).replace(/\/$/, "");
  const absoluteImage = image
    ? image.startsWith("http")
      ? image
      : `${baseUrl}${image}`
    : undefined;

  return {
    title: {
      absolute: `Blogs | ${title}`,
    },
    description: description,
    openGraph: {
      title: title,
      description: description,
      type: "article",
      publishedTime: date,
      tags,
      images: absoluteImage
        ? [
            {
              url: absoluteImage,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: absoluteImage ? [absoluteImage] : [],
    },
  };
};

const BlogDetailPage: React.FC<BlogDetailParams> = async ({ params }) => {
  const slug = (await params).slug;
  const { compiledMDX, source } = await getBlog(slug);

  const blog = compiledMDX.frontmatter;

  const [relatedBlogs, altBlogs] = await Promise.all([
    getRelatedBlogs(slug, blog.tags, 4),
    getAltBlogs(slug),
  ]);

  return (
    <div className="max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 my-24">
      <header>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6">
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="size-4" />
              {timeSinceOrDate(blog.date)}
            </span>

            <span className="flex items-center gap-1">
              <Clock className="size-4" />
              {blog.readingTime}
            </span>
          </div>

          <ExplainDropdown title={blog.title} source={source} />
        </div>

        <TypographyH1 className="text-4xl font-bold mb-4">
          {blog.title}
        </TypographyH1>

        <TypographyP className="text-muted-foreground mb-6">
          {blog.description}
        </TypographyP>

        <div className="flex gap-2 flex-wrap mb-6">
          {blog.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="uppercase">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="bg-muted/50 border-l-4 border-primary p-4 rounded-r-lg">
          <TypographyP className="italic text-muted-foreground m-0">
            <strong className="text-foreground not-italic">TL;DR:</strong>{" "}
            {blog["TL;DR"]}
          </TypographyP>
        </div>

        {blog.alt && (
          <div className="mt-4 flex items-center justify-between gap-4 rounded-lg border bg-muted/30 px-4 py-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Badge variant="outline" className="uppercase text-xs">
                Alt
              </Badge>
              <span>You are reading an alternate version of this post.</span>
            </div>
            <Link
              href={`/blogs/${blog.alt}`}
              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline shrink-0"
            >
              <ArrowLeft className="size-3.5" />
              Read Main Version
            </Link>
          </div>
        )}

        {altBlogs.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-muted/30 px-4 py-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="size-4 text-primary shrink-0" />
              <span>This post has an alternate version:</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {altBlogs.map((altBlog) => (
                <Link
                  key={altBlog.slug}
                  href={`/blogs/${altBlog.slug}`}
                  className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                >
                  <Badge variant="secondary" className="uppercase text-xs">
                    Alt
                  </Badge>
                  {altBlog.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {blog.image && (
        <figure className="my-10">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-sm">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-contain w-full h-full bg-black"
              priority
            />
          </div>

          {blog.caption && (
            <figcaption className="text-center text-sm text-muted-foreground mt-2 italic">
              {blog.caption}
            </figcaption>
          )}
        </figure>
      )}

      <article className="mt-10">{compiledMDX.content}</article>

      {relatedBlogs.length > 0 && (
        <section className="mt-24 border-t pt-12">
          <TypographyH2 className="text-2xl font-semibold mb-8">
            Related Blogs
          </TypographyH2>

          <div className="grid gap-6 sm:grid-cols-2">
            {relatedBlogs.map((blog) => (
              <BlogListItem blog={blog} key={blog.title} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default BlogDetailPage;
