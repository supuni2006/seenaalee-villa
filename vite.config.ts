import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"), // "@/..." points at the src folder
    },
  },
  // The site now has real pages (/about, /rooms ...), so it must be served
  // from the domain root. See public/.htaccess and public/_redirects.
  base: "/",
  server: { port: 8080 },
});
