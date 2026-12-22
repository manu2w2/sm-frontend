import { env } from "node:process";
import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { sveltekit, type Config } from "@sveltejs/kit/vite";
import { svelteSitemap } from 'svelte-sitemap/vite';
import { defineConfig } from "vite";

type CspDirectives = Required<Required<Config>["csp"]>["directives"];

const registrationOrigins = new Set(
    (env.VITE_ENABLE_REGISTRATION === "true"
        ? [env.VITE_DELEGATION_API_URL, env.VITE_FACULTY_API_URL]
        : [])
        .flatMap(url => url ? [new URL(url).origin] : []) as CspDirectives["connect-src"]
);

export default defineConfig({
    plugins: [
        sveltekit({
            preprocess: vitePreprocess(),
            adapter: adapter(),
            csp: {
                directives: {
                    "default-src": ["self"],
                    "base-uri": ["self"],
                    "object-src": ["none"],
                    "script-src": ["self", "https://w.behold.so", "https://static.cloudflareinsights.com"],
                    "style-src": ["self", "unsafe-inline"],
                    "img-src": ["self", "data:", "https:"],
                    "font-src": ["self", "data:"],
                    "connect-src": ["self", "https://*.behold.so", "https://cloudflareinsights.com", ...registrationOrigins],
                    "frame-src": ["https://script.google.com", "https://*.googleusercontent.com"]
                }
            }
        }),
        svelteSitemap({ domain: 'https://smmun.com', resetTime: true, ignore: ['registro/valladolidmun', 'privacidad'], changeFreq: 'monthly' })
    ]
});
