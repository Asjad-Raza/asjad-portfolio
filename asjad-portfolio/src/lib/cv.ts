import fs from 'node:fs';
import path from 'node:path';
import { person } from '../data/site';

/** The Download CV button only renders when the PDF is actually in public/. */
export const hasCv = fs.existsSync(path.join(process.cwd(), 'public', person.cvFile));
export const cvHref = `/${person.cvFile}`;
