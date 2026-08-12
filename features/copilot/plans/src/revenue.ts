import { promises as fs } from 'fs';
import path from 'path';

export interface RevenueEntry {
  id: string;
  date: string; // YYYY-MM-DD
  source: string;
  description?: string;
  amount: number;
  currency: string;
  notes?: string;
}

export class RevenueLog {
  filePath: string;

  constructor(filePath?: string) {
    this.filePath = filePath ?? path.join(process.cwd(), 'features', 'copilot', 'plans', 'data', 'revenue.json');
  }

  async load(): Promise<RevenueEntry[]> {
    try {
      const raw = await fs.readFile(this.filePath, 'utf-8');
      const data = JSON.parse(raw) as RevenueEntry[];
      return data;
    } catch (err: any) {
      if (err.code === 'ENOENT') return [];
      throw err;
    }
  }

  async save(entries: RevenueEntry[]): Promise<void> {
    const dir = path.dirname(this.filePath);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(entries, null, 2), 'utf-8');
  }

  async add(entry: Omit<RevenueEntry, 'id'>): Promise<RevenueEntry> {
    const entries = await this.load();
    const newEntry: RevenueEntry = { ...entry, id: Date.now().toString() };
    entries.push(newEntry);
    await this.save(entries);
    return newEntry;
  }

  async list(): Promise<RevenueEntry[]> {
    return this.load();
  }

  async toCSV(): Promise<string> {
    const entries = await this.load();
    const headers = ['id','date','source','description','amount','currency','notes'];
    const rows = entries.map(e => [e.id, e.date, e.source, (e.description||''), e.amount.toString(), e.currency, (e.notes||'')]
      .map(cell => `"${String(cell).replace(/"/g,'""')}"`).join(','));
    return [headers.join(','), ...rows].join('\n');
  }
}
