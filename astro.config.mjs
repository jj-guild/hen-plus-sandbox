import { defineConfig } from "astro/config";

const BASE_PATH = process.env.BASE_PATH || "/hen+";

export default defineConfig({
  base: BASE_PATH,
  trailingSlash: "ignore",
});
