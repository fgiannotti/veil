import { describe, expect, it } from "vitest";
import { parseArgentinaDatosIpc, parseDatosGobIpc } from "../src/server/indicators/ipc";

describe("parseArgentinaDatosIpc", () => {
  it("keeps the national headline index and normalizes the month", () => {
    const points = parseArgentinaDatosIpc([
      { periodo: "2026-11", regionId: "nacional", aperturaId: "ipc-0", indice: 12980.678 },
      { periodo: "2026-11", regionId: "gba", aperturaId: "ipc-0", indice: 1 },
      { periodo: "2026-10", regionId: "nacional", aperturaId: "ipc-0", indice: 12785.9 },
      { periodo: "2026-11", regionId: "nacional", aperturaId: "bienes-y-servicios-b", indice: 9 },
    ]);
    expect(points).toEqual([
      { date: "2026-10-01", ipcIndex: 12785.9 },
      { date: "2026-11-01", ipcIndex: 12980.678 },
    ]);
  });
});

describe("parseDatosGobIpc", () => {
  it("reads the official series pairs", () => {
    expect(
      parseDatosGobIpc({
        data: [
          ["2026-10-01", 12785.9321],
          ["2026-09-01", 12514.1508],
        ],
      }),
    ).toEqual([
      { date: "2026-09-01", ipcIndex: 12514.1508 },
      { date: "2026-10-01", ipcIndex: 12785.9321 },
    ]);
  });
});
