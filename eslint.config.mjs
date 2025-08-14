import { FlatCompat } from "@eslint/eslintrc"
import remotion from "@remotion/eslint-plugin"
import prettier from "eslint-config-prettier"

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname
})

const [nextPlugin] = compat.extends("plugin:@next/next/recommended")

const eslintConfig = [
  ...compat.extends("next/typescript"),
  nextPlugin,
  {
    ...remotion.flatPlugin,
    rules: {
      ...remotion.flatPlugin.rules,
      ...Object.entries(nextPlugin.rules).reduce((acc, [key]) => {
        return { ...acc, [key]: "off" }
      }, {})
    },
    files: ["src/remotion/**"]
  },
  prettier
]

export default eslintConfig
