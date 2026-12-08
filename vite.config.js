import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        birthdayGift: resolve(root, "birthday-gift/index.html"),
        stickerSizes: resolve(root, "sticker-sizes.html"),
      },
    },
  },
});
