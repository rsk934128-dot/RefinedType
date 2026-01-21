import { config } from 'dotenv';
config();

import '@/ai/flows/check-grammar-and-spelling.ts';
import '@/ai/flows/rephrase-existing-text.ts';
import '@/ai/flows/generate-text-from-prompt.ts';