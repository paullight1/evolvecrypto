const form = document.querySelector('form');
const { from, to, amount } = form.elements;
const button = form.querySelector('button');
const result = document.querySelector('#result');
let revision = 0;
async function get(path) {
  const res = await fetch(path);
  const data = await res.json();
  if (!res.ok) throw Error(data.error);
  return data;
}
function node(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}
form.addEventListener('input', () => {
  revision++;
  result.replaceChildren();
  button.disabled = false;
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  const current = ++revision;
  button.disabled = true;
  result.textContent = 'Calculating…';
  try {
    const data = await get('/api/quote?' + new URLSearchParams({from:from.value,to:to.value,amount:amount.value}));
    if (current === revision) result.replaceChildren(node('span','Estimated receipt'), node('strong',data.receive + ' ' + data.to),
      node('p','Includes a 0.30% demo fee of ' + data.fee + ' ' + data.to + '.'));
  } catch (error) { if (current === revision) result.textContent = error.message; }
  finally { if (current === revision) button.disabled = false; }
});
async function load() {
  try {
    const market = await get('/api/market');
    if (market.hasLogo) {
      const logo = document.getElementById('brand-logo');
      logo.src = '/brand-logo.png';
      logo.hidden = false;
    }
    document.querySelector('#brand').textContent = market.name;
    document.title = market.name + ' · Quote desk';
    document.documentElement.style.setProperty('--accent', market.accent);
    for (const asset of market.assets) {
      for (const select of [from,to]) select.add(new Option(asset.symbol, asset.symbol));
      const row = document.createElement('div');
      row.append(node('dt',asset.name), node('dd',new Intl.NumberFormat('en-US',{style:'currency', currency:'USD'}).format(asset.priceCents / 100)));
      document.querySelector('#prices').append(row);
    }
    to.value = 'ETH';
    button.disabled = false;
  } catch {
    result.textContent = 'Reference prices could not load. ';
    const retry = node('button','Try again');
    retry.type = 'button';
    retry.onclick = () => location.reload();
    result.append(retry);
  }
}
void load();
