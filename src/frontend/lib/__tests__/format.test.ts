import { describe, expect, it } from "vitest";
import { formatPEN } from "../format";

describe("formatPEN", () => {
    it("formats céntimos as soles", () => {
        // Intl may use a non-breaking space after "S/".
        expect(formatPEN(7_200_000).replace(/\s/g, " ")).toBe("S/ 72,000.00");
    });

    it("returns an empty string for missing values", () => {
        expect(formatPEN(null)).toBe("");
        expect(formatPEN(undefined)).toBe("");
    });
});
