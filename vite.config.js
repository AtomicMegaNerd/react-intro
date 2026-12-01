import { defineConfig } from "vite"
import { playwright } from "@vitest/browser-playwright"
import babel from "@rolldown/plugin-babel"
import react, { reactCompilerPreset } from "@vitejs/plugin-react"
import { tanstackRouter } from "@tanstack/router-plugin/vite"

export default defineConfig({
  server: {
    // This makes it really easy to bypass CORS issues
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
      "/public": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },

  test: {
    coverage: {
      reporter: ["text", "json", "html"],
    },
    projects: [
      {
        test: {
          name: "happy-dom",
          include: ["src/__tests__/**/*.node.test.jsx"],
          environment: "happy-dom",
        },
      },
      {
        test: {
          name: "browser",
          include: ["src/__tests__/**/*.browser.test.jsx"],
          browser: {
            enabled: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },

  plugins: [tanstackRouter(), react(), babel({ presets: [reactCompilerPreset()] })],
})
