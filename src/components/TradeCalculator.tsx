import { useState } from 'react';

const fields = [
  { key: 'entry', label: 'Buy at' },
  { key: 'stop', label: 'Sell if wrong at' },
  { key: 'target', label: 'Target' },
  { key: 'loss', label: 'Most I can lose' },
] as const;

type Key = (typeof fields)[number]['key'];

const toNumber = (text: string) => Number(text.replace(',', '.'));

export default function TradeCalculator() {
  const [input, setInput] = useState<Record<Key, string>>({
    entry: '100',
    stop: '95',
    target: '115',
    loss: '1000',
  });

  const entry = toNumber(input.entry);
  const stop = toNumber(input.stop);
  const target = toNumber(input.target);
  const loss = toNumber(input.loss);
  const valid = stop > 0 && stop < entry && entry < target && loss > 0;

  // The tiny margin keeps 0.3 / 0.1 from counting as 2.9999.
  const risk = entry - stop;
  const gain = target - entry;
  const ratio = gain / risk + 1e-9;
  const shares = Math.floor(loss / risk + 1e-9);
  const riskShare = risk / (risk + gain);

  const results = [
    { label: 'Gain against risk', value: `${(Math.floor(ratio * 10) / 10).toFixed(1)} to 1` },
    { label: 'Shares to buy', value: shares.toLocaleString('en-GB') },
    { label: 'To break even, it has to work', value: `${Math.round(riskShare * 100)}% of the time` },
  ];

  return (
    <div className="rounded-xl border border-gray-300 p-5 dark:border-[#3A3F4B] md:p-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {fields.map(({ key, label }) => (
          <label key={key} className="block text-sm text-gray-700 dark:text-[#E4E6EB]">
            {label}
            <input
              type="text"
              inputMode="decimal"
              value={input[key]}
              onChange={event => setInput({ ...input, [key]: event.target.value })}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base tabular-nums text-gray-900 dark:border-[#3A3F4B] dark:bg-[#252A34] dark:text-[#E4E6EB]"
            />
          </label>
        ))}
      </div>

      <div aria-live="polite">
        {valid ? (
          <>
            <div className="mt-6 flex gap-0.5 text-sm">
              <div style={{ width: `${riskShare * 100}%` }}>
                <div className="h-3 rounded-l bg-[#8A919E] dark:bg-[#9CA3AF]" />
                <p className="mt-1 text-gray-500 dark:text-[#9CA3AF]">Risk</p>
              </div>
              <div className="flex-1">
                <div className="h-3 rounded-r bg-[#2563EB] dark:bg-[#60A5FA]" />
                <p className="mt-1 text-gray-500 dark:text-[#9CA3AF]">Gain</p>
              </div>
            </div>

            <dl className="mt-5 grid gap-4 md:grid-cols-3">
              {results.map(result => (
                <div key={result.label}>
                  <dt className="text-sm text-gray-500 dark:text-[#9CA3AF]">{result.label}</dt>
                  <dd className="text-xl font-bold">{result.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-gray-700 dark:text-[#E4E6EB]">
              {ratio >= 3
                ? 'At least three to one, so it passes the rule.'
                : 'Below three to one, so the rule says to skip it.'}
            </p>
          </>
        ) : (
          <p className="mt-5 text-gray-700 dark:text-[#E4E6EB]">
            Fill in all four numbers. The selling price has to be below the buying price, and the
            target above it.
          </p>
        )}
      </div>
    </div>
  );
}
