import { defineConfig } from "vite";
import path, { resolve } from "node:path";
import * as glob from "glob";
import handlebars from "vite-plugin-handlebars";
import getPageContext from "./src/data/index.js";

const __dirname = import.meta.dirname;

// Normalizar la ruta base para GitHub Pages
const base_path = (process.env.DEPLOY_BASE_URL || "/")
    .replace(/\/+$/, "") + "/";

function obtenerHtmlFiles() {
    return Object.fromEntries(
        glob.sync("./**/*.html", {
            ignore: [
                "./dist/**",
                "./node_modules/**"
            ]
        }).map((file) => {
            return [
                file.slice(0, file.length - path.extname(file).length),
                resolve(__dirname, file)
            ];
        })
    );
}

export default defineConfig({
    appType: "mpa",
    base: base_path,

    build: {
        rolldownOptions: {
            input: obtenerHtmlFiles()
        }
    },

    plugins: [
        handlebars({
            partialDirectory: resolve(__dirname, "src/components"),
            context: (pagePath) => ({
                ...getPageContext(pagePath),
                baseUrl: base_path
            })
        })
    ]
});