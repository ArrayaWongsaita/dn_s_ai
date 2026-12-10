import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 28,
  "slug": "expense-prisma",
  "title": "เก็บรายจ่ายลงฐานข้อมูลด้วย Prisma",
  "language": "th",
  "slideCount": 34
};

export const topics: Topics = {
  topics: [
    { id: 'model', section: 'หน้าในสมุด: model Expense', title: 'หน้าในสมุด: model Expense', components: ['generator + datasource', 'ชนิดของช่อง', 'ค่าเริ่มต้น', 'amountSatang'] },
    { id: 'migrate', section: 'จากแบบฟอร์มเป็นตารางจริง', title: 'จากแบบฟอร์มเป็นตารางจริง', components: ['migrate dev', 'migration.sql', 'prisma/migrations', 'generate'] },
    { id: 'client', section: 'PrismaClient: เขียน อ่าน นับ ลบ', title: 'PrismaClient: เขียน อ่าน นับ ลบ', components: ['adapter', 'prisma.config.ts', 'create', 'findMany', 'count', 'delete'] },
  ],
};

// prisma/schema.prisma on the solutions branch, as it is.
const SCHEMA = "generator client {\n  provider = \"prisma-client\"\n  output   = \"../generated/prisma\"\n}\n\ndatasource db {\n  provider = \"sqlite\"\n}\n\nmodel Expense {\n  id           Int      @id @default(autoincrement())\n  title        String\n  amountSatang Int\n  category     String?\n  spentAt      DateTime @default(now())\n  createdAt    DateTime @default(now())\n}\n";

// prisma/migrations/20261203091200_init/migration.sql, as it is.
const MIGRATION = "-- CreateTable\nCREATE TABLE \"Expense\" (\n    \"id\" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,\n    \"title\" TEXT NOT NULL,\n    \"amountSatang\" INTEGER NOT NULL,\n    \"category\" TEXT,\n    \"spentAt\" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,\n    \"createdAt\" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP\n);\n";

// src/configs/prisma.config.ts on the solutions branch, as it is.
const PRISMA_CONFIG = "import { PrismaBetterSqlite3 } from \"@prisma/adapter-better-sqlite3\";\nimport { PrismaClient } from \"../../generated/prisma/client.js\";\nimport { env } from \"./env.config.js\";\n\n/**\n * Prisma client กลาง\n *\n * Prisma 7 ต้องใช้ driver adapter (better-sqlite3) ต่อกับ SQLite\n * connection string มาจาก EXPENSE_DATABASE_URL ใน .env\n */\nconst adapter = new PrismaBetterSqlite3({ url: env.EXPENSE_DATABASE_URL });\n\nexport const prisma = new PrismaClient({ adapter });\n";

// src/lessons/06-expense-cli/31-expense-prisma-setup.ts on the solutions branch, as it is.
const LESSON = "import { prisma } from \"../../configs/prisma.config.js\";\n\n/**\n * Lesson 31: Prisma 7 + SQLite setup (Expense table)\n *\n * คำสั่งที่ใช้ครั้งแรก (รันไปแล้ว):\n *   pnpm add @prisma/client@7 @prisma/adapter-better-sqlite3@7\n *   pnpm add -D prisma@7 @types/better-sqlite3\n *   pnpm prisma migrate dev --name init\n *   pnpm prisma generate\n *\n * ไฟล์ที่เกี่ยวข้อง:\n *   prisma/schema.prisma    → model Expense\n *   prisma7.config.ts       → datasource url (EXPENSE_DATABASE_URL)\n *   src/configs/prisma.config.ts → PrismaClient + better-sqlite3 adapter\n */\n\n// ---------- 1) เขียนข้อมูลจริงลง SQLite ----------\nconst created = await prisma.expense.create({\n  data: {\n    title: \"กาแฟทดสอบ\",\n    amountSatang: 6500, // 65.00 บาท\n    category: \"food\",\n  },\n});\n\nconsole.log(\"created:\", created);\n\n// ---------- 2) อ่านกลับมา ----------\nconst rows = await prisma.expense.findMany({\n  orderBy: { id: \"desc\" },\n  take: 5,\n});\n\nconsole.log(\"\\nrows:\", rows);\nconsole.log(\"จำนวนทั้งหมด:\", await prisma.expense.count());\n\n// ---------- 3) ลบข้อมูลทดสอบ ----------\nawait prisma.expense.delete({ where: { id: created.id } });\nconsole.log(\"\\nลบข้อมูลทดสอบแล้ว\");\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });
const prisma = (c: string): Listing => ({ lang: 'prisma', status: 'verified', reason: '', code: c });
const sql = (c: string): Listing => ({ lang: 'sql', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  schema: prisma(SCHEMA),
  migration: sql(MIGRATION),
  prismaConfig: ts(PRISMA_CONFIG),
  lesson31: ts(LESSON),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04, node v26.13.1, prisma 7.10.1.
// lesson31: the rows block is printed once with "…" (the same row as `created`).
// migrateDev / generate: run in a copy of the project with the same schema.prisma and prisma7.config.ts,
//   because this project's database already holds the migration; the datasource path is replaced with "…".
// alreadySync: run in this project. probe A–C: src/probe/p28/ (code not in the repo), stack traces cut.
export const outputs: Record<string, Block> = {
  lesson31: text("created: {\n  id: 1,\n  title: 'กาแฟทดสอบ',\n  amountSatang: 6500,\n  category: 'food',\n  …\n}\nrows: [ … ]\nจำนวนทั้งหมด: 1\n\nลบข้อมูลทดสอบแล้ว"),
  migrateDev: text("Prisma schema loaded from prisma/schema.prisma.\nDatasource \"db\": SQLite database \"dev.db\" at \"…\"\n\nApplying migration `20261204001842_init`\n\nThe following migration(s) have been created and applied from new schema changes:\n\nprisma/migrations/\n  └─ 20261204001842_init/\n    └─ migration.sql"),
  generate: text("✔ Generated Prisma Client (7.10.1) to … in 91ms"),
  alreadySync: text("Already in sync, no schema change or pending migration was found."),
  probeA: text("PrismaClientKnownRequestError: \nInvalid `prisma.expense.create()` invocation in\n…/src/probe/p28/a-no-migrate.ts:6:38   ← ยังไม่ได้ migrate\n\n→ 6 const created = await prisma.expense.create(\n\nThe table `main.Expense` does not exist in the current database.\n  code: 'P2021',"),
  probeB: text("PrismaClientValidationError: \n…\n→ 4 const created = await prisma.expense.create({\n      data: {\n        title: \"กาแฟทดสอบ\",\n        amountBaht: 65,\n        category: \"food\",\n    +   amountSatang: Int\n      }\n    })\n\nArgument `amountSatang` is missing."),
  probeC: text("created id: 5\nลบครั้งแรก: 5\nPrismaClientKnownRequestError: \nInvalid `prisma.expense.delete()` invocation in\n…\n→ 13 const second = await prisma.expense.delete(\n…\nAn operation failed because it depends on one or more records\nthat were required but not found. No record was found for a delete.\n  code: 'P2025',"),
};
