import { type NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const config: NextConfig = {
  output: "standalone",
  agentRules: false,
  poweredByHeader: false,
  compress: false,
  images: { unoptimized: true },
  allowedDevOrigins: ["10.200.0.20"],
  redirects: () => [
    {
      source: "/",
      has: [{ type: "host", value: "vapronva\\.ru" }],
      destination: "/en",
      permanent: false,
    },
    {
      source: "/:lang(en|ru)",
      has: [{ type: "host", value: "vapronva\\.pw" }],
      destination: "https://vapronva.ru/:lang",
      permanent: false,
    },
  ],
};

export default withSentryConfig(config, {
  org: "cmld",
  project: "vapronvapw-web",
  sentryUrl: "https://sentry.cumlord.ru/",
  bundleSizeOptimizations: {
    excludeDebugStatements: true,
    excludeReplayIframe: true,
    excludeReplayShadowDom: true,
  },
});
