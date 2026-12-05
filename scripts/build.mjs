import { cpSync, mkdirSync } from 'node:fs';

const outputDirectory = 'dist';

mkdirSync(outputDirectory, { recursive: true });
cpSync('index.html', `${outputDirectory}/index.html`, { force: true });
cpSync('rail', `${outputDirectory}/rail`, { recursive: true, force: true });
cpSync('.nojekyll', `${outputDirectory}/.nojekyll`, { force: true });

console.log('Static preview files are ready in dist');
