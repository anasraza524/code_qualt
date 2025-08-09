'use client';
import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

// dynamic import of client components (Monaco + Diff) — prevents server errors
const Editor = dynamic(() => import('../components/CodeEditor'), { ssr: false });
const Diff = dynamic(() => import('../components/DiffViewer'), { ssr: false });

const DEFAULT_CODE = `import React from 'react';

export default function Sample() {
  return (
    <div className="hero">
      <img src="/banner.png" />
      <a href="https://example.com">Visit</a>
      <div role="navigation">
        <a href="/about">About</a>
      </div>
    </div>
  );
}
`;

export default function Page() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [result, setResult] = useState<{ code: string; appliedRules: string[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [enabledRules, setEnabledRules] = useState<string[]>([
    'img-alt',
    'img-lazy',
    'external-rel',
    'semantic-divs'
  ]);

  useEffect(() => {
    // nothing for now
  }, []);

  async function handleTransform() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/transform', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, filename: 'Sample.jsx', rules: enabledRules })
      });
      const json = await res.json();
      if (res.ok) setResult(json);
      else alert(json.error || 'Transform failed.');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      alert('Failed to call API: ' + (err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function toggleRule(id: string) {
    setEnabledRules((s) => (s.includes(id) ? s.filter((r) => r !== id) : [...s, id]));
  }

  return (
    <main>
      <h1 className="text-3xl font-semibold mb-4">CodeQualt — MVP</h1>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white p-4 rounded shadow">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-medium">Editor</h2>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(code);
                }}
                className="px-3 py-1 bg-slate-100 rounded"
              >
                Copy
              </button>
              <button
                onClick={() => setCode(DEFAULT_CODE)}
                className="px-3 py-1 bg-slate-100 rounded"
              >
                Reset
              </button>
              <button
                onClick={handleTransform}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                {loading ? 'Transforming...' : 'Transform'}
              </button>
            </div>
          </div>

          <div style={{ height: 420 }}>
            <Editor value={code} onChange={(v) => setCode(v)} language="javascript" />
          </div>
        </div>

        <aside className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-medium mb-2">Rules</h2>
          <div className="space-y-2">
            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={enabledRules.includes('img-alt')}
                onChange={() => toggleRule('img-alt')}
              />
              <div>
                <div className="font-medium">img-alt</div>
                <div className="text-sm text-slate-600">Add missing alt="" to &lt;img&gt;</div>
              </div>
            </label>

            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={enabledRules.includes('img-lazy')}
                onChange={() => toggleRule('img-lazy')}
              />
              <div>
                <div className="font-medium">img-lazy</div>
                <div className="text-sm text-slate-600">Add loading="lazy" to images</div>
              </div>
            </label>

            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={enabledRules.includes('external-rel')}
                onChange={() => toggleRule('external-rel')}
              />
              <div>
                <div className="font-medium">external-rel</div>
                <div className="text-sm text-slate-600">Add rel to external links</div>
              </div>
            </label>

            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={enabledRules.includes('semantic-divs')}
                onChange={() => toggleRule('semantic-divs')}
              />
              <div>
                <div className="font-medium">semantic-divs</div>
                <div className="text-sm text-slate-600">Simple div→section/nav heuristics</div>
              </div>
            </label>
          </div>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={enabledRules.includes('aria-label')}
              onChange={() => toggleRule('aria-label')}
            />
            <div>
              <div className="font-medium">aria-label</div>
              <div className="text-sm text-slate-600">
                Add aria-label to interactive elements missing one
              </div>
            </div>
          </label>

          <div className="mt-4">
            <h3 className="font-medium">Result</h3>
            {result ? (
              <>
                <div className="text-sm text-slate-700 mb-2">
                  Applied rules: {result.appliedRules.join(', ') || 'none'}
                </div>
                <div style={{ height: 220 }}>
                  <Diff original={code} modified={result.code} />
                </div>
              </>
            ) : (
              <div className="text-sm text-slate-600">No result yet. Click Transform.</div>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}
