import { defineConfig } from 'tsdown';

const banner = `// NAME: Playlist Tools
// AUTHOR: lorypelli
// DESCRIPTION: Make the + button save songs to the top of a playlist you choose.`;

export default defineConfig({
    banner,
    entry: { 'playlist-tools': 'src/index.ts' },
    format: 'iife',
    loader: { '.svg': 'text' },
    minify: true,
    outputOptions: { entryFileNames: '[name].js' },
});
