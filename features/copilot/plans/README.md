# Revenue Log

This directory contains a small TypeScript module to record revenue entries for the plans feature.

Files:
- src/revenue.ts — RevenueEntry interface and RevenueLog class (load, save, add, list, toCSV)
- src/cli.ts — simple CLI to add/list/export entries (run with ts-node)
- data/revenue.json — stored entries (JSON array)

Quick start:
1. Install dev deps: npm install
2. Add an entry:
   npx ts-node src/cli.ts add '{"date":"2026-08-12","source":"sales","description":"Monthly plan X","amount":1500,"currency":"EGP","notes":"invoice #123"}'
3. List entries:
   npx ts-node src/cli.ts list
4. Export CSV:
   npx ts-node src/cli.ts csv
