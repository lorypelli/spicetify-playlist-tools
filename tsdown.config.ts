import { defineConfig } from 'tsdown';

const banner = `// NAME: Add to Top
// AUTHOR: lorypelli
// DESCRIPTION: Make the + button save songs to the top of a playlist you choose.
// Generated from src/ by "pnpm build": do not edit by hand.`;

export default defineConfig({
    banner,
    // The output sits in the root, next to the sources: never clean it.
    clean: false,
    dts: false,
    entry: { 'add-to-top': 'src/index.ts' },
    format: 'iife',
    hash: false,
    inputOptions: { experimental: { attachDebugInfo: 'none' } },
    minify: true,
    outDir: '.',
    outputOptions: { entryFileNames: '[name].js' },
    platform: 'browser',
});
