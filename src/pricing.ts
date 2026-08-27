/**
 * Invoice line pricing.
 *
 * Money is handled in integer minor units (cents) throughout. No floats cross
 * a function boundary in this module, because a rounded-at-the-end float total
 * disagrees with the per-line totals a customer sees on the invoice.
 */

export type LineItem = {
	/** Stable identifier, unique within an invoice. */
	id: string;
	description: string;
	/** Unit price in minor units. Must be a non-negative integer. */
	unitPriceCents: number;
	/** Must be a positive integer. */
	quantity: number;
};

export type PricedLine = {
	id: string;
	/** unitPriceCents * quantity. */
	subtotalCents: number;
	/** Currently always equal to subtotalCents; discounts are not supported. */
	totalCents: number;
};

export type InvoiceTotals = {
	lines: PricedLine[];
	subtotalCents: number;
	taxCents: number;
	totalCents: number;
};

/** Basis points, so a 8.25% rate is 825 and stays an integer. */
export type TaxRateBps = number;

export class PricingError extends Error {}

function assertLine(line: LineItem): void {
	if (!Number.isInteger(line.unitPriceCents) || line.unitPriceCents < 0) {
		throw new PricingError(
			`line ${line.id}: unitPriceCents must be a non-negative integer`,
		);
	}
	if (!Number.isInteger(line.quantity) || line.quantity <= 0) {
		throw new PricingError(`line ${line.id}: quantity must be a positive integer`);
	}
}

/**
 * Round half away from zero, which is what invoices in every jurisdiction we
 * bill in expect. `Math.round` rounds half up, which is wrong for negatives.
 */
export function roundHalfAwayFromZero(value: number): number {
	return value < 0 ? -Math.round(-value) : Math.round(value);
}

export function priceInvoice(
	items: readonly LineItem[],
	taxRateBps: TaxRateBps,
): InvoiceTotals {
	if (!Number.isInteger(taxRateBps) || taxRateBps < 0) {
		throw new PricingError("taxRateBps must be a non-negative integer");
	}

	const lines: PricedLine[] = items.map((item) => {
		assertLine(item);
		const subtotalCents = item.unitPriceCents * item.quantity;
		return { id: item.id, subtotalCents, totalCents: subtotalCents };
	});

	const subtotalCents = lines.reduce((sum, line) => sum + line.totalCents, 0);
	const taxCents = roundHalfAwayFromZero((subtotalCents * taxRateBps) / 10_000);

	return { lines, subtotalCents, taxCents, totalCents: subtotalCents + taxCents };
}
