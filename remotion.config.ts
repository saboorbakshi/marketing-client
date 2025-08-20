import path from "path"
import { Config } from "@remotion/cli/config"
import { enableTailwind } from "@remotion/tailwind-v4"

Config.setVideoImageFormat("jpeg")
Config.setOverwriteOutput(true)
Config.overrideWebpackConfig((current) => {
  return {
    ...current,
    resolve: {
      ...(current.resolve ?? {}),
      alias: {
        ...(current.resolve?.alias ?? {}),
        "@": path.resolve(process.cwd(), ".") // maps "@/..." to project root
      },
      // ensure TS/TSX resolve nicely
      extensions: Array.from(
        new Set([".ts", ".tsx", ".js", ".jsx", ".json", ...(current.resolve?.extensions ?? [])])
      )
    }
  }
})

Config.overrideWebpackConfig(enableTailwind)
