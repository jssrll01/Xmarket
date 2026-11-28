import React from 'react';
import { money } from '../lib/currency';
import { safeFixed } from '../lib/format';

const row = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  fontSize: 14,
  padding: '3px 0',
};

const m = (v) => money(Number(safeFixed(v)), 'tofixed');

const hr = (
  <hr style={{ margin: '8px 0', border: 'none', borderTop: '1px solid var(--border)' }} />
);

export default function OrderTotals({
  items = [],
  showItems = false,
  subtotal = 0,
  shipping = 0,
  hideShipping = false,
  xcardDiscount = 0,
  productDiscount = 0,
  total = 0,
}) {
  return (
    <div>
      {showItems &&
        items.map((i, n) => (
          <div key={i.rowId || i.id || n} style={{ ...row, fontSize: 13 }}>
            <span>{i.name} × {i.quantity}</span>
            <span>{m((Number(i.price) || 0) * (Number(i.quantity) || 1))}</span>
          </div>
        ))}

      {showItems && hr}

      <div style={row}>
        <span>Subtotal</span>
        <span>{m(subtotal)}</span>
      </div>

      {productDiscount > 0 && (
        <div style={row}>
          <span>Total Discount</span>
          <span>-{m(productDiscount)}</span>
        </div>
      )}

      {xcardDiscount > 0 && (
        <div style={row}>
          <span>Xcard</span>
          <span>-{m(xcardDiscount)}</span>
        </div>
      )}

      {!hideShipping && (
        <div style={{ ...row, padding: '8px 0' }}>
          <span>Shipping Fee</span>
          {shipping === null ? (
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>Set by courier</span>
          ) : shipping === 0 ? (
            <span>FREE</span>
          ) : (
            <span>{m(shipping)}</span>
          )}
        </div>
      )}

      {hr}

      <div style={{ ...row, fontWeight: 800, fontSize: 18 }}>
        <span>Total</span>
        <span>{m(total)}</span>
      </div>
    </div>
  );
}
