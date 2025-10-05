/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "network-utilities-info",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
      providers: {
        aws: {
          profile: "carmelo",
          region: "us-east-2"
        }
      }
    };
  },
  async run() {
    const stage = $app.stage

    const isProduction = stage === "production"

    const baseDomain = isProduction ? "tools.paledusk.net" : `${stage}.tools.paledusk.net`

    const dns = sst.aws.dns({
      zone: "Z05404853O344C1KQ0TX1"
    })

    const router = new sst.aws.Router("Router", {
      domain: {
        name: baseDomain,
        aliases: ["*." + baseDomain],
        dns
      }
    })

    const site = new sst.aws.StaticSite("Site", {
      build: {
        command: "npm run build",
        output: "dist"
      },
      router: {
        instance: router,
        path: "/"
      }
    })
    return {
      siteUrl: site.url
    }
  },
});
