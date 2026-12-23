import { defineConfig } from 'tsdown';

const banner = `// NAME: Playlist Tools
// AUTHOR: lorypelli
// DESCRIPTION: Make the + button save songs to the top of a playlist you choose.`;

export default defineConfig({
    banner,
    clean: false,
    entry: { 'add-to-top': 'src/index.ts' },
    format: 'iife',
    minify: true,
    outDir: '.',
    outputOptions: { entryFileNames: '[name].js' },
});
