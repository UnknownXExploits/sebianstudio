import { cp, mkdir, rm } from 'node:fs/promises';
import { constants } from 'node:fs';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });

await cp('index.html', 'dist/index.html', { mode: constants.COPYFILE_FICLONE });
await cp('index.seb', 'dist/index.seb', { mode: constants.COPYFILE_FICLONE });
await cp('public/sebian-runtime.js', 'dist/sebian-runtime.js', { mode: constants.COPYFILE_FICLONE });

await cp('src/sebian/compiler', 'dist/compiler', { recursive: true });
await cp('ide', 'dist/ide', { recursive: true });

console.log('Built static Sebian Studio in dist/');
