import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" membuat hasil build bisa dipasang di GitHub Pages (subfolder repo) maupun domain sendiri
export default defineConfig({ plugins: [react()], base: "./" });
