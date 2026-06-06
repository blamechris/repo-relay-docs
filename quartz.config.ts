import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration for Rah6 Documentation
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Repo Relay Documentation",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "en-US",
    baseUrl: "www.blamechris.com/repo-relay-docs",
    ignorePatterns: ["private", "templates", ".obsidian", "quartz", "node_modules", "archive", "package*.json", "tsconfig.json", "*.config.ts", "*.layout.ts"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Orbitron",
        body: "Source Sans Pro",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#faf8ff",
          lightgray: "#e3ddf0",
          gray: "#8b7fa8",
          darkgray: "#3d3450",
          dark: "#241b33",
          secondary: "#6b3fa0",
          tertiary: "#5865f2",
          highlight: "rgba(107, 63, 160, 0.12)",
          textHighlight: "#5865f255",
        },
        darkMode: {
          light: "#15111f",
          lightgray: "#241d33",
          gray: "#5f5478",
          darkgray: "#cdc4e0",
          dark: "#ede8f7",
          secondary: "#a78bfa",
          tertiary: "#7984f5",
          highlight: "rgba(167, 139, 250, 0.15)",
          textHighlight: "#7984f544",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
