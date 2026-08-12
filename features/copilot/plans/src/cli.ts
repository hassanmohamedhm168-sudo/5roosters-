#!/usr/bin/env node

import { RevenueLog } from './revenue';

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];
  const rl = new RevenueLog();

  if (cmd === 'add') {
    // Expect a JSON string as second arg or prompt minimal CSV-like args
    const json = args[1];
    if (!json) {
      console.error('Usage: npx ts-node src/cli.ts add "{\"date\":\"2026-08-12\",\"source\":\"sales\",\"amount\":1500,\"currency\":\"EGP\"}"');
      process.exit(1);
    }
    try {
      const obj = JSON.parse(json);
      const entry = await rl.add(obj);
      console.log('Added entry:', entry);
    } catch (err) {
      console.error('Invalid JSON or error adding entry:', err);
      process.exit(1);
    }
  } else if (cmd === 'list') {
    const entries = await rl.list();
    console.log(JSON.stringify(entries, null, 2));
  } else if (cmd === 'csv') {
    const csv = await rl.toCSV();
    console.log(csv);
  } else {
    console.log('Usage: npx ts-node src/cli.ts <add|list|csv> [args]');
    console.log('Examples:\n  npx ts-node src/cli.ts add "{\"date\":\"2026-08-12\",\"source\":\"sales\",\"amount\":1500,\"currency\":\"EGP\"}"\n  npx ts-node src/cli.ts list\n  npx ts-node src/cli.ts csv');
  }
}

main().catch(err => { console.error(err); process.exit(1); });
