import { describe, expect, it } from "vitest";
import { rateLimitWaitMessage } from "../src/server/rate-limit";

describe("rateLimitWaitMessage", () => {
  it("uses seconds under a minute", () => {
    expect(rateLimitWaitMessage(1)).toBe("Demasiados intentos. Probá de nuevo en 1 segundo.");
    expect(rateLimitWaitMessage(12)).toBe("Demasiados intentos. Probá de nuevo en 12 segundos.");
  });

  it("rounds up to minutes", () => {
    expect(rateLimitWaitMessage(60)).toBe("Demasiados intentos. Probá de nuevo en 1 minuto.");
    expect(rateLimitWaitMessage(61)).toBe("Demasiados intentos. Probá de nuevo en 2 minutos.");
  });
});
