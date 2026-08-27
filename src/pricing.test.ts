import { describe, expect, it } from "vitest";
import { PricingError, priceInvoice, roundHalfAwayFromZero } from "./pricing.js";

const line = (id: string, unitPriceCents: number, quantity: number) => ({
	id,
	description: id,
	unitPriceCents,
	quantity,
});

describe("priceInvoice", () => {
	it("multiplies unit price by quantity per line", () => {
		const result = priceInvoice([line("a", 1250, 3)], 0);
		expect(result.lines[0].subtotalCents).toBe(3750);
		expect(result.subtotalCents).toBe(3750);
	});

	it("applies tax in basis points to the subtotal", () => {
		const result = priceInvoice([line("a", 10_000, 1)], 825);
		expect(result.taxCents).toBe(825);
		expect(result.totalCents).toBe(10_825);
	});

	it("rounds tax half away from zero", () => {
		const result = priceInvoice([line("a", 101, 1)], 500);
		expect(result.taxCents).toBe(5);
	});

	it("sums multiple lines", () => {
		const result = priceInvoice([line("a", 500, 2), line("b", 250, 4)], 0);
		expect(result.subtotalCents).toBe(2000);
	});

	it("rejects a fractional unit price", () => {
		expect(() => priceInvoice([line("a", 10.5, 1)], 0)).toThrow(PricingError);
	});

	it("rejects a zero quantity", () => {
		expect(() => priceInvoice([line("a", 100, 0)], 0)).toThrow(PricingError);
	});

	it("rejects a negative tax rate", () => {
		expect(() => priceInvoice([line("a", 100, 1)], -1)).toThrow(PricingError);
	});
});

describe("roundHalfAwayFromZero", () => {
	it("rounds .5 away from zero in both directions", () => {
		expect(roundHalfAwayFromZero(2.5)).toBe(3);
		expect(roundHalfAwayFromZero(-2.5)).toBe(-3);
	});
});
