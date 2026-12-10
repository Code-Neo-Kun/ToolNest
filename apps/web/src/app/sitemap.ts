import { MetadataRoute } from "next";
import { TOOLS, CATEGORIES } from "@/lib/tools-registry";
import { BLOG_POSTS } from "@/lib/blog-data";
import { SITE_URL } from "@/lib/site-config";

const NOW = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const functionalTools = TOOLS.filter((t) => t.isFunctional);

  const toolPages: MetadataRoute.Sitemap = functionalTools.map((tool) => ({
    url: `${SITE_URL}/tools/${tool.slug}`,
    lastModified: NOW,
    changeFrequency: "monthly",
    priority: tool.isPopular ? 0.9 : 0.8,
  }));

  const categoryPages: MetadataRoute.Sitemap = Object.keys(CATEGORIES).map(
    (cat) => ({
      url: `${SITE_URL}/category/${cat}`,
      lastModified: NOW,
      changeFrequency: "weekly",
      priority: 0.7,
    }),
  );

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: NOW,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const comparisonPages: MetadataRoute.Sitemap = [
    "iloveimg",
    "imresizer",
    "imageresizer",
    "ilovepdf",
    "tinypng",
  ].map((slug) => ({
    url: `${SITE_URL}/vs/${slug}`,
    lastModified: NOW,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: NOW,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/all-tools`,
      lastModified: NOW,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/category`,
      lastModified: NOW,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: NOW,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...categoryPages,
    ...toolPages,
    ...blogPages,
    ...comparisonPages,
    {
      url: `${SITE_URL}/support`,
      lastModified: NOW,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: NOW,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: NOW,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: NOW,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
