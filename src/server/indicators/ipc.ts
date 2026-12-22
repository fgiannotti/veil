import seed from "./seed.json";

export interface IpcPoint {
  date: string; // YYYY-MM-01
  ipcIndex: number;
}

interface SeedRow {
  date: string;
  ipcIndex: number;
  usdBlueBuy: number;
  usdBlueSell: number;
}

interface Seed {
  notes: string;
  rows: SeedRow[];
}

const SEED = seed as Seed;

const ARGENTINA_DATOS_IPC =
  "https://api.argentinadatos.com/v1/finanzas/indices/ipc/series";
const DATOS_GOB_IPC =
  "https://apis.datos.gob.ar/series/api/series/?ids=148.3_INIVELNAL_DICI_M_26&limit=5000&format=json";

const FETCH_MS = 15_000;

interface ArgentinaDatosIpcRow {
  periodo?: string;
  regionId?: string;
  aperturaId?: string;
  indice?: number | null;
}

interface DatosGobSeries {
  data?: [string, number][];
}

function monthStart(periodo: string): string | null {
  const match = /^(\d{4})-(\d{2})/.exec(periodo);
  if (!match) return null;
  return `${match[1]}-${match[2]}-01`;
}

/** National headline CPI index (base Dec 2016) from ArgentinaDatos. */
export function parseArgentinaDatosIpc(payload: unknown): IpcPoint[] {
  if (!Array.isArray(payload)) return [];
  const points: IpcPoint[] = [];
  for (const row of payload as ArgentinaDatosIpcRow[]) {
    if (row.regionId !== "nacional" || row.aperturaId !== "ipc-0") continue;
    if (typeof row.indice !== "number" || !Number.isFinite(row.indice) || row.indice <= 0) {
      continue;
    }
    const date = row.periodo ? monthStart(row.periodo) : null;
    if (!date) continue;
    points.push({ date, ipcIndex: row.indice });
  }
  points.sort((a, b) => a.date.localeCompare(b.date));
  return points;
}

/** Official INDEC national CPI index from datos.gob.ar. */
export function parseDatosGobIpc(payload: unknown): IpcPoint[] {
  const data = (payload as DatosGobSeries | null)?.data;
  if (!Array.isArray(data)) return [];
  const points: IpcPoint[] = [];
  for (const row of data) {
    if (!Array.isArray(row) || typeof row[0] !== "string" || typeof row[1] !== "number") {
      continue;
    }
    if (!Number.isFinite(row[1]) || row[1] <= 0) continue;
    const date = monthStart(row[0]);
    if (!date) continue;
    points.push({ date, ipcIndex: row[1] });
  }
  points.sort((a, b) => a.date.localeCompare(b.date));
  return points;
}

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(FETCH_MS),
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`IPC fetch failed: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

function seedSeries(): IpcPoint[] {
  return SEED.rows.map((r) => ({ date: r.date, ipcIndex: r.ipcIndex }));
}

/**
 * Live national IPC index. Prefers ArgentinaDatos (INDEC, usually one month ahead
 * of datos.gob.ar), then the official series API, then the bundled snapshot.
 */
export async function fetchIpcSeries(): Promise<IpcPoint[]> {
  try {
    const points = parseArgentinaDatosIpc(await fetchJson(ARGENTINA_DATOS_IPC));
    if (points.length > 0) return points;
    throw new Error("ArgentinaDatos IPC series was empty");
  } catch (err) {
    console.warn("ArgentinaDatos IPC fetch failed; trying datos.gob.ar.", err);
  }

  try {
    const points = parseDatosGobIpc(await fetchJson(DATOS_GOB_IPC));
    if (points.length > 0) return points;
    throw new Error("datos.gob.ar IPC series was empty");
  } catch (err) {
    console.warn("datos.gob.ar IPC fetch failed; using bundled IPC snapshot.", err);
  }

  return seedSeries();
}

export function getSeed(): SeedRow[] {
  return SEED.rows;
}
