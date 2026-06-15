import { HtmlBasePlugin } from "@11ty/eleventy";

// Local/dev/verify builds run at the site root (pathPrefix "/"), which is what
// Magic Shell expects — the config is byte-identical to a plain build then.
// CI sets MS_PATH_PREFIX (e.g. "/lafayette-eleventy/") for GitHub Project Pages,
// which serves from a subpath; HtmlBasePlugin then rewrites every root-absolute
// URL in the HTML output so assets and links resolve under the subpath.
const pathPrefix = process.env.MS_PATH_PREFIX || "/";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/img": "img" });
  if (pathPrefix !== "/") eleventyConfig.addPlugin(HtmlBasePlugin);
  return {
    pathPrefix,
    dir: {
      input: "src",
      output: "dist",
      includes: "_includes",
      data: "_data",
    },
  };
}
