import { defineConfig } from 'tsdown';
import manifest from './manifest.json' with { type: 'json' };

const banner = [
    `NAME: ${manifest.name}`,
    `AUTHOR: ${manifest.authors[0].name}`,
    `DESCRIPTION: ${manifest.description}`,
    'DO NOT EDIT: this file is generated from src/ by pnpm build',
]
    .map((line) => `// ${line}`)
    .join('\n');

export default defineConfig({
    banner,
    css: { minify: true },
    entry: { 'playlist-tools': 'src/index.ts' },
    format: 'iife',
    loader: { '.svg': 'dataurl' },
    minify: true,
    outputOptions: { entryFileNames: '[name].js' },
});
