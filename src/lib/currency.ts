// Currency utility — all prices stored and displayed natively in PKR

/**
 * Format a price value as Pakistani Rupees.
 * e.g. formatPrice(15400) → "Rs. 15,400"
 */
export function formatPrice(amount: number): string {
    return `Rs. ${amount.toLocaleString('en-PK')}`;
}
