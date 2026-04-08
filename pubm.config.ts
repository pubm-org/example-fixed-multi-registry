import { defineConfig } from "@pubm/core";

export default defineConfig({
  versioning: "fixed",
  packages: [
    { path: "packages/core", registries: ["npm", "jsr"] },
    { path: "packages/utils", registries: ["npm"] },
  ],
  branch: "main",
});
