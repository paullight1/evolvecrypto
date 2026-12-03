import { readFileSync, statSync } from 'node:fs';

export function partnerStyle(env, themeColour) {
  const accent = env.BRAND_ACCENT ?? themeColour;
  if (!/^#[a-f0-9]{6}$/i.test(accent)) throw Error('BRAND_ACCENT must be a six-digit hex colour.');
  const channels = [1,3,5].map(i => {
    const c = parseInt(accent.slice(i,i+2),16)/255;
    return c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4;
  });
  const luminance = 0.2126*channels[0] + 0.7152*channels[1] + 0.0722*channels[2];
  if (1.05/(luminance+0.05) < 4.5) throw Error('Choose a brand accent with at least 4.5:1 contrast against white.');
  let logo;
  if (env.BRAND_LOGO_FILE) {
    if (statSync(env.BRAND_LOGO_FILE).size > 65536) throw Error('Choose a PNG logo up to 64 KiB.');
    logo = readFileSync(env.BRAND_LOGO_FILE);
    if (!logo.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))) throw Error('Choose a PNG logo.');
  }
  return { accent, logo };
}
