const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const formatPrice = (price: number) => usd.format(price);

export interface PriceLine {
  size?: string;
  text: string;
  soon?: boolean;
}

/** Turns an item's `price` / `prices` into display lines. */
export function priceLines(data: {
  price?: number;
  prices?: { size: string; price: number }[];
}): PriceLine[] {
  if (data.prices?.length) {
    return data.prices.map((p) => ({ size: p.size, text: formatPrice(p.price) }));
  }
  if (data.price !== undefined) return [{ text: formatPrice(data.price) }];
  return [{ text: 'Price coming soon', soon: true }];
}
