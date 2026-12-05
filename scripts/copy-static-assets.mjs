import { cpSync, mkdirSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
cpSync('css', 'dist/css', { recursive: true });
cpSync('image', 'dist/image', { recursive: true });
