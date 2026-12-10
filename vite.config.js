import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const previewMode = process.env.BASE44_PREVIEW_MODE === "1";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    // The preview proxy forwards the sandbox host, whose id rotates per environment.
    allowedHosts: previewMode
      ? [
          ".localhost",
          process.env.BASE44_SANDBOX_HOST_DOMAIN
            ? `.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`
            : "",
          process.env.BASE44_PUBLIC_HOST_SUFFIX
            ? `3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`
            : "",
        ].filter(Boolean)
      : undefined,
    // Served through the https preview proxy on port 443.
    hmr: previewMode ? { clientPort: 443 } : undefined,
  },
});
