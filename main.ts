import { mkdirSync, writeFileSync } from 'node:fs';

const slogan = 'Wanted: agents. Reward: USDC.';
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', slogan + '\n', 'utf8');
