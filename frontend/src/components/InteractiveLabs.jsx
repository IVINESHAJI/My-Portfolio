import { useCallback, useEffect, useState } from 'react';
import { Check, Lock, RefreshCw, ShieldAlert, Unlock } from 'lucide-react';

const toHex = (buffer) =>
  Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

const fromHex = (hex) => {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i += 1) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
};

export const CryptoProtocolLab = () => {
  const [sessionFingerprint, setSessionFingerprint] = useState('');
  const [aesKey, setAesKey] = useState(null);
  const [plaintext, setPlaintext] = useState(
    'Verify STRIDE threat model before staging deployment.'
  );
  const [frame, setFrame] = useState(null);
  const [tampered, setTampered] = useState(false);
  const [verifyResult, setVerifyResult] = useState(null);
  const [nonceCounter, setNonceCounter] = useState(1);

  const establishSession = useCallback(async () => {
    try {
      const alice = await window.crypto.subtle.generateKey(
        { name: 'ECDH', namedCurve: 'P-256' },
        true,
        ['deriveBits']
      );
      const bob = await window.crypto.subtle.generateKey(
        { name: 'ECDH', namedCurve: 'P-256' },
        true,
        ['deriveBits']
      );
      const sharedBits = await window.crypto.subtle.deriveBits(
        { name: 'ECDH', public: bob.publicKey },
        alice.privateKey,
        256
      );
      const hkdfBase = await window.crypto.subtle.importKey(
        'raw',
        sharedBits,
        'HKDF',
        false,
        ['deriveKey']
      );
      const salt = window.crypto.getRandomValues(new Uint8Array(16));
      const derivedKey = await window.crypto.subtle.deriveKey(
        {
          name: 'HKDF',
          hash: 'SHA-256',
          salt,
          info: new TextEncoder().encode('e2ee-messenger-session-v1'),
        },
        hkdfBase,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
      const fpDigest = await window.crypto.subtle.digest('SHA-256', sharedBits);
      setAesKey(derivedKey);
      setSessionFingerprint(toHex(fpDigest).slice(0, 24));
      setFrame(null);
      setTampered(false);
      setVerifyResult(null);
      setNonceCounter(1);
    } catch {
      setVerifyResult({
        ok: false,
        message: 'Web Crypto API is unavailable in this browser context.',
      });
    }
  }, []);

  useEffect(() => {
    establishSession();
  }, [establishSession]);

  const handleEncrypt = async () => {
    if (!aesKey || !plaintext.trim()) return;
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(plaintext);
    const aad = new TextEncoder().encode(`seq:${nonceCounter}`);
    const encrypted = await window.crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: aad },
      aesKey,
      encoded
    );
    setFrame({
      seq: nonceCounter,
      nonceHex: toHex(iv),
      cipherHex: toHex(encrypted),
    });
    setNonceCounter((c) => c + 1);
    setTampered(false);
    setVerifyResult(null);
  };

  const handleTamper = () => {
    if (!frame) return;
    const bytes = fromHex(frame.cipherHex);
    bytes[0] = bytes[0] ^ 0xff;
    setFrame({ ...frame, cipherHex: toHex(bytes) });
    setTampered(true);
    setVerifyResult(null);
  };

  const handleDecrypt = async () => {
    if (!aesKey || !frame) return;
    try {
      const iv = fromHex(frame.nonceHex);
      const data = fromHex(frame.cipherHex);
      const aad = new TextEncoder().encode(`seq:${frame.seq}`);
      const decrypted = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv, additionalData: aad },
        aesKey,
        data
      );
      setVerifyResult({
        ok: true,
        message: new TextDecoder().decode(decrypted),
      });
    } catch {
      setVerifyResult({
        ok: false,
        message:
          'Authentication tag mismatch — AES-GCM rejected the tampered ciphertext frame.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Active Ephemeral Session (ECDH + HKDF-SHA256 + AES-256-GCM)
          </div>
          <div className="font-mono text-xs text-zinc-900 dark:text-zinc-100 mt-1 tabular-nums">
            Fingerprint: {sessionFingerprint || 'Generating...'}
          </div>
        </div>
        <button
          type="button"
          onClick={establishSession}
          className="min-h-[38px] px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Rotate Ephemeral Keys
        </button>
      </div>

      <div className="space-y-3">
        <label
          htmlFor="crypto-lab-plaintext"
          className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
        >
          Plaintext Message Payload
        </label>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            id="crypto-lab-plaintext"
            type="text"
            value={plaintext}
            onChange={(e) => setPlaintext(e.target.value)}
            className="flex-1 min-h-[42px] px-3.5 py-2 text-sm bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="button"
            onClick={handleEncrypt}
            className="min-h-[42px] px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Lock className="w-3.5 h-3.5" />
            Encrypt Frame
          </button>
        </div>
      </div>

      {frame && (
        <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Sequence &amp; 96-bit Nonce
              </div>
              <div className="font-mono text-xs text-zinc-900 dark:text-zinc-100 break-all bg-zinc-50 dark:bg-zinc-900 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 tabular-nums">
                seq:{frame.seq} · {frame.nonceHex}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                AES-GCM Ciphertext + Auth Tag {tampered ? '(1 Byte Flipped)' : ''}
              </div>
              <div className="font-mono text-xs text-zinc-900 dark:text-zinc-100 break-all bg-zinc-50 dark:bg-zinc-900 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 max-h-24 overflow-y-auto">
                {frame.cipherHex}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDecrypt}
              className="min-h-[40px] px-4 py-2 text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Unlock className="w-3.5 h-3.5" />
              Verify &amp; Decrypt
            </button>
            <button
              type="button"
              onClick={handleTamper}
              className="min-h-[40px] px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Simulate MITM Tamper
            </button>
          </div>

          {verifyResult && (
            <div
              className={`p-3.5 rounded-lg border text-xs flex items-start gap-2.5 ${
                verifyResult.ok
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                  : 'bg-red-50/70 dark:bg-red-950/30 border-red-200 dark:border-red-900 text-red-900 dark:text-red-200'
              }`}
            >
              {verifyResult.ok ? (
                <Check className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <div>
                <div className="font-semibold mb-0.5">
                  {verifyResult.ok ? 'Verified Plaintext' : 'Integrity Check Failed'}
                </div>
                <div className="font-mono break-words">{verifyResult.message}</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const INITIAL_BOOK = {
  asks: [
    { id: 'A3', price: 68450, qty: 1.4, ts: 1 },
    { id: 'A2', price: 68420, qty: 0.85, ts: 2 },
    { id: 'A1', price: 68400, qty: 1.2, ts: 3 },
  ],
  bids: [
    { id: 'B1', price: 68380, qty: 1.1, ts: 4 },
    { id: 'B2', price: 68350, qty: 2.0, ts: 5 },
    { id: 'B3', price: 68310, qty: 1.65, ts: 6 },
  ],
};

export const OrderBookLab = () => {
  const [asks, setAsks] = useState(INITIAL_BOOK.asks);
  const [bids, setBids] = useState(INITIAL_BOOK.bids);
  const [side, setSide] = useState('BUY');
  const [orderType, setOrderType] = useState('LIMIT');
  const [price, setPrice] = useState('68400');
  const [qty, setQty] = useState('0.75');
  const [trades, setTrades] = useState([]);
  const [statusNotice, setStatusNotice] = useState(
    'Submit an order to test deterministic price-time priority matching.'
  );

  const resetBook = () => {
    setAsks(INITIAL_BOOK.asks);
    setBids(INITIAL_BOOK.bids);
    setTrades([]);
    setStatusNotice('Order book reset to initial resting liquidity.');
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const numericQty = Number(qty);
    const numericPrice = Number(price);

    if (!Number.isFinite(numericQty) || numericQty <= 0) {
      setStatusNotice('Quantity must be greater than 0.');
      return;
    }
    if (orderType !== 'MARKET' && (!Number.isFinite(numericPrice) || numericPrice <= 0)) {
      setStatusNotice('Price must be greater than 0 for non-market orders.');
      return;
    }

    const oppSide = side === 'BUY' ? [...asks] : [...bids];
    // Sort opposite side by best price first, then earliest timestamp
    oppSide.sort((a, b) =>
      side === 'BUY'
        ? a.price - b.price || a.ts - b.ts
        : b.price - a.price || a.ts - b.ts
    );

    const canMatch = (levelPrice) => {
      if (orderType === 'MARKET') return true;
      return side === 'BUY' ? numericPrice >= levelPrice : numericPrice <= levelPrice;
    };

    // Strict FOK pre-check: must have full liquidity available at acceptable price
    if (orderType === 'FOK') {
      const available = oppSide
        .filter((lvl) => canMatch(lvl.price))
        .reduce((sum, lvl) => sum + lvl.qty, 0);
      if (available + 1e-9 < numericQty) {
        setStatusNotice(
          `FOK ${side} ${numericQty.toFixed(2)} BTC rejected — insufficient matching liquidity (${available.toFixed(2)} BTC available).`
        );
        return;
      }
    }

    let remaining = numericQty;
    const newTrades = [];
    const nextOpp = [];

    for (const level of oppSide) {
      if (remaining > 1e-9 && canMatch(level.price)) {
        const fillQty = Math.min(remaining, level.qty);
        remaining = Number((remaining - fillQty).toFixed(4));
        const leftover = Number((level.qty - fillQty).toFixed(4));
        newTrades.push({
          id: `T-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
          side,
          type: orderType,
          price: level.price,
          qty: Number(fillQty.toFixed(4)),
        });
        if (leftover > 1e-9) {
          nextOpp.push({ ...level, qty: leftover });
        }
      } else {
        nextOpp.push(level);
      }
    }

    let nextBids = side === 'BUY' ? [...bids] : nextOpp;
    let nextAsks = side === 'BUY' ? nextOpp : [...asks];

    if (remaining > 1e-9 && orderType === 'LIMIT') {
      const resting = {
        id: `${side[0]}-${Date.now().toString().slice(-4)}`,
        price: numericPrice,
        qty: remaining,
        ts: Date.now(),
      };
      if (side === 'BUY') {
        nextBids.push(resting);
      } else {
        nextAsks.push(resting);
      }
    }

    // Keep asks sorted descending for display (lowest ask near spread), bids descending
    nextAsks.sort((a, b) => b.price - a.price || a.ts - b.ts);
    nextBids.sort((a, b) => b.price - a.price || a.ts - b.ts);

    setAsks(nextAsks);
    setBids(nextBids);
    if (newTrades.length > 0) {
      setTrades((prev) => [...newTrades, ...prev].slice(0, 6));
    }

    const filledTotal = Number((numericQty - remaining).toFixed(4));
    if (filledTotal === 0 && orderType === 'LIMIT') {
      setStatusNotice(
        `LIMIT ${side} ${numericQty} BTC @ $${numericPrice.toLocaleString()} added to resting book.`
      );
    } else if (remaining > 0 && orderType === 'IOC') {
      setStatusNotice(
        `IOC ${side}: filled ${filledTotal} BTC; cancelled remaining ${remaining} BTC.`
      );
    } else if (filledTotal > 0) {
      setStatusNotice(
        `${orderType} ${side}: matched ${filledTotal} BTC across ${newTrades.length} fill${newTrades.length > 1 ? 's' : ''}${
          remaining > 0 && orderType === 'LIMIT' ? `; ${remaining} BTC resting.` : '.'
        }`
      );
    } else {
      setStatusNotice(`${orderType} ${side} produced no fills.`);
    }
  };

  const bestAsk = asks.length > 0 ? Math.min(...asks.map((a) => a.price)) : null;
  const bestBid = bids.length > 0 ? Math.max(...bids.map((b) => b.price)) : null;
  const spread = bestAsk && bestBid ? bestAsk - bestBid : null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Order Entry Form */}
        <form onSubmit={handleSubmitOrder} className="md:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              BTC / USDT Order Entry
            </span>
            <button
              type="button"
              onClick={resetBook}
              className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 inline-flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              Reset Book
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg">
            {['BUY', 'SELL'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSide(s)}
                className={`min-h-[36px] text-xs font-semibold rounded-md transition-colors ${
                  side === s
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {['LIMIT', 'MARKET', 'IOC', 'FOK'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setOrderType(type)}
                className={`min-h-[36px] text-xs font-mono font-medium rounded-lg border transition-colors ${
                  orderType === type
                    ? 'bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="ob-price"
                className="block text-xs text-zinc-500 dark:text-zinc-400 mb-1"
              >
                Price (USD)
              </label>
              <input
                id="ob-price"
                type="number"
                step="10"
                disabled={orderType === 'MARKET'}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-xs font-mono tabular-nums bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label
                htmlFor="ob-qty"
                className="block text-xs text-zinc-500 dark:text-zinc-400 mb-1"
              >
                Quantity (BTC)
              </label>
              <input
                id="ob-qty"
                type="number"
                step="0.05"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-xs font-mono tabular-nums bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[42px] px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Execute {orderType} {side}
          </button>

          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            {statusNotice}
          </p>
        </form>

        {/* Live Order Book Depth & Recent Fills */}
        <div className="md:col-span-7 space-y-4">
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-zinc-50/50 dark:bg-zinc-900/40">
            <div className="grid grid-cols-3 px-4 py-2.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
              <span>Side / ID</span>
              <span className="text-right">Price (USD)</span>
              <span className="text-right">Size (BTC)</span>
            </div>

            <div className="divide-y divide-zinc-200/60 dark:divide-zinc-800/60">
              {asks.slice(-4).map((a) => (
                <div
                  key={a.id}
                  className="grid grid-cols-3 px-4 py-2 text-xs font-mono tabular-nums"
                >
                  <span className="text-red-600 dark:text-red-400">ASK · {a.id}</span>
                  <span className="text-right text-zinc-900 dark:text-zinc-100">
                    ${a.price.toLocaleString()}
                  </span>
                  <span className="text-right text-zinc-600 dark:text-zinc-400">
                    {a.qty.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="px-4 py-2 bg-zinc-100/90 dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-600 dark:text-zinc-400 tabular-nums">
              <span>Spread</span>
              <span>{spread !== null ? `$${spread.toLocaleString()}` : '—'}</span>
            </div>

            <div className="divide-y divide-zinc-200/60 dark:divide-zinc-800/60">
              {bids.slice(0, 4).map((b) => (
                <div
                  key={b.id}
                  className="grid grid-cols-3 px-4 py-2 text-xs font-mono tabular-nums"
                >
                  <span className="text-emerald-700 dark:text-emerald-400">
                    BID · {b.id}
                  </span>
                  <span className="text-right text-zinc-900 dark:text-zinc-100">
                    ${b.price.toLocaleString()}
                  </span>
                  <span className="text-right text-zinc-600 dark:text-zinc-400">
                    {b.qty.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {trades.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Recent Matched Fills
              </div>
              <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/70 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-[#111113]">
                {trades.map((t) => (
                  <div
                    key={t.id}
                    className="px-4 py-2 flex items-center justify-between text-xs font-mono tabular-nums"
                  >
                    <span className="text-zinc-700 dark:text-zinc-300">
                      {t.type} {t.side}
                    </span>
                    <span className="text-zinc-900 dark:text-zinc-100">
                      {t.qty} BTC @ ${t.price.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
