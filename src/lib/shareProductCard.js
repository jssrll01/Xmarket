import { matchPath } from 'react-router-dom';
import { supabase } from './supabase';
import { cfg } from './searchBoostConfig';
import { nameOf } from './productIndex';
import { makeCard } from './shareCard';

export async function shareProductCard() {
  const m = matchPath({ path: cfg.route, end: false }, window.location.pathname);
  if (!m) throw new Error('missing');
  const val = decodeURIComponent(m.params[cfg.param]);
  const col = cfg.param === 'productId' ? 'id' : cfg.param;
  let { data } = await supabase.from(cfg.table).select('*').eq(col, val).maybeSingle();
  if (!data && col !== 'id') ({ data } = await supabase.from(cfg.table).select('*').eq('id', val).maybeSingle());
  if (!data) throw new Error('missing');
  const blob = await makeCard(data);
  const f = new File([blob], 'xmarket-product.png', { type: 'image/png' });
  const text = nameOf(data) + ' - ' + window.location.href;
  if (navigator.canShare && navigator.canShare({ files: [f] })) {
    await navigator.share({ files: [f], text, title: nameOf(data) });
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'xmarket-product.png';
  a.click();
}
