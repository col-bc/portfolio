import type { Contract } from '@/prisma/contract.d.js';
import contractJson from '@/prisma/contract.json' with { type: 'json' };
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import 'dotenv/config';

const connectionString = process.env.DATABASE_URL!;

export const contract = contractFromJson<Contract>(contractJson);

export const db = postgres({ url: connectionString, contract });
