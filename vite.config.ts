import path from "node:path";
import {fileURLToPath} from "node:url";

import react from "@vitejs/plugin-react";
import {defineConfig, loadEnv} from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PRODUCTION_CSP = [
  "default-src 'none'",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "script-src 'self'",
  "script-src-elem 'self'",
  "style-src 'self' 'unsafe-inline'",
  "style-src-elem 'self'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'none'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "form-action 'self'",
].join("; ");

function buildSecurityHeaders(csp?: string): Record<string, string> {
  const headers = {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Permissions-Policy":
      "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
  };

  return csp
    ? {
        "Content-Security-Policy": csp,
        ...headers,
      }
    : headers;
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), "");
  const proxyTarget = env.VITE_API_PROXY_TARGET || "http://127.0.0.1:3000";
  const developmentSecurityHeaders = buildSecurityHeaders();
  const productionSecurityHeaders = buildSecurityHeaders(PRODUCTION_CSP);

  return {
    plugins: [react()],
    root: path.resolve(__dirname, "client"),
    envDir: __dirname,
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "client", "src"),
      },
    },
    build: {
      outDir: path.resolve(__dirname, "dist"),
      emptyOutDir: true,
      rollupOptions: {
        output: {
          manualChunks: {
            "gravity-ui": ["@gravity-ui/uikit", "@gravity-ui/icons"],
            "data-access": ["@tanstack/react-query"],
            validation: ["zod"],
          },
        },
      },
    },
    server: {
      host: "127.0.0.1",
      port: 5001,
      hmr: false,
      headers: developmentSecurityHeaders,
      proxy: {
        "/api": {
          target: proxyTarget,
          changeOrigin: true,
          ws: true,
        },
      },
    },
    preview: {
      host: "127.0.0.1",
      port: 5001,
      headers: productionSecurityHeaders,
    },
  };
});
