// Fixed demonstration prices in USD cents. Token amounts use eight decimal places.
const scale = 100000000n;
export const assets = [
  { symbol: 'BTC', name: 'Bitcoin', priceCents: 8000000 },
  { symbol: 'ETH', name: 'Ethereum', priceCents: 300000 },
  { symbol: 'USDC', name: 'USD Coin', priceCents: 100 },
];

function units(value) {
  if (!/^\d{1,8}(\.\d{1,8})?$/.test(value)) throw Error('Enter a positive amount with up to eight decimal places.');
  const [whole, fraction = ''] = value.split('.');
  return BigInt(whole) * scale + BigInt(fraction.padEnd(8, '0'));
}

function decimal(value) {
  const digits = value.toString().padStart(9, '0');
  return (digits.slice(0, -8) + '.' + digits.slice(-8)).replace(/\.?0+$/, '');
}

export function quote(from, to, input) {
  const source = assets.find(asset => asset.symbol === from);
  const target = assets.find(asset => asset.symbol === to);
  if (!source || !target || from === to) throw Error('Choose two different supported assets.');
  const amount = units(input);
  const gross = amount * BigInt(source.priceCents) / BigInt(target.priceCents);
  const fee = (gross * 30n + 9999n) / 10000n;
  if (gross <= fee) throw Error('Increase the amount so the estimated receipt exceeds the demo fee.');
  return { from, to, amount: decimal(amount), fee: decimal(fee), receive: decimal(gross - fee), feeBps: 30 };
}
