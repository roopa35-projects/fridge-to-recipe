import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Fridge to Recipe",
        short_name: "VeggieRecipes",
        description: "Tap what you have, get quick recipes",
        theme_color: "#2D5A3D",
        background_color: "#FAF7F0",
        display: "standalone",
        icons: [
          { src: "pwa-192.svg", sizes: "192x192", type: "image/svg+xml" },
          { src: "pwa-512.svg", sizes: "512x512", type: "image/svg+xml" }
        ]
      }
    })
  ],
  server: {
    proxy: { "/api": "http://localhost:3002" }
  }
});
