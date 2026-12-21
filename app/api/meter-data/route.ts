import { promises as fs } from 'node:fs';
import path from 'node:path';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Keep the filename explicit so Next/Vercel includes the asset in the
// serverless function bundle. Update this value when publishing a new export.
const DATA_FILE = process.env.METER_DATA_FILE || 'AiM_meter_readings_2026-12-21.csv';

export async function GET() {
  const filePath = path.join(process.cwd(), 'public', 'data', DATA_FILE);

  try {
    const csv = await fs.readFile(filePath, 'utf8');

    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Cache-Control': 'no-store, max-age=0',
        'X-Meter-Data-File': DATA_FILE,
      },
    });
  } catch (error) {
    console.error('Unable to read meter data file', { filePath, error });

    return new Response(`Meter data file is unavailable: ${DATA_FILE}`, {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}
