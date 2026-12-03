import test from 'node:test';
import assert from 'node:assert/strict';
import { createPreview } from './server.mjs';
import { quote } from './market.mjs';

test('demo quotes deduct the fee once and preserve units', () => {
  assert.deepEqual(quote('ETH','USDC','1'), {from:'ETH',to:'USDC',amount:'1',receive:'2991',fee:'9',feeBps:30});
  for (const amount of ['-1','', '1e5', '0.000000001','0']) assert.throws(() => quote('BTC','ETH',amount));
});

test('partner API and input errors', async () => {
  const server = createPreview({ BRAND_NAME:'Harbor', BRAND_THEME:'indigo' });
  await new Promise(r => server.listen(0,'127.0.0.1',r));
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    assert.equal((await (await fetch(base + '/api/market')).json()).name, 'Harbor');
    assert.equal((await fetch(base + '/api/quote?from=BTC&to=BTC&amount=1')).status,400);
    assert.equal((await (await fetch(base + '/api/quote?from=BTC&to=USDC&amount=1')).json()).receive,'79760');
  } finally { await new Promise(r => server.close(r)); }
});
