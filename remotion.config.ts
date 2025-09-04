import path from "path"
import { Config } from "@remotion/cli/config"
import { enableTailwind } from "@remotion/tailwind-v4"

Config.setVideoImageFormat("jpeg")
Config.setOverwriteOutput(true)
Config.overrideWebpackConfig((current) => {
  const base = enableTailwind(current)

  return {
    ...base,
    resolve: {
      ...(base.resolve ?? {}),
      alias: {
        ...(base.resolve?.alias ?? {}),
        "@": path.resolve(process.cwd(), ".") // maps "@/..." to project root
      },
      // ensure TS/TSX resolve nicely
      extensions: Array.from(
        new Set([".ts", ".tsx", ".js", ".jsx", ".json", ...(base.resolve?.extensions ?? [])])
      )
    }
  }
})
