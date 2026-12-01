import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PROFILE } from './portfolio';

// Build-time check: the CV button only renders once the PDF exists in /public,
// so the site never ships a link that 404s. Drop the file at
// public/Alexsander-Gonzalez-CV.pdf (or change PROFILE.resumeUrl).
export const HAS_RESUME = existsSync(join(process.cwd(), 'public', PROFILE.resumeUrl));
