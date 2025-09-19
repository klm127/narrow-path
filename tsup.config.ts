/*
    Generates the 'dist' package
*/

import { defineConfig } from "tsup"

export default defineConfig((config) => {
	return {
		clean: true,
		sourcemap: true,
		entry: ["./src/lib/index.ts"],
		format: ["esm"],
		outDir: "dist",
		external: ["react", "react-dom"],
		minify: true,
		dts: true,
	}
})
