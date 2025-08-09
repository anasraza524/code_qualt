import * as parser from '@babel/parser';
import traverse from '@babel/traverse';
import generate from '@babel/generator';
import prettier from 'prettier';
import * as t from '@babel/types';

import { ruleList } from './rules';

type TransformOptions = { filename?: string; rules?: string[] };

export async function transformCode(code: string, options: TransformOptions = {}) {
  const filename = options.filename || 'file.jsx';
  const plugins: parser.ParserOptions['plugins'] = ['jsx'];
  if (/\.tsx?$/.test(filename)) plugins.push('typescript');

  const ast = parser.parse(code, {
    sourceType: 'module',
    plugins
  });

  const appliedRules: string[] = [];

  // Run selected rules
  for (const rule of ruleList) {
    if (options.rules && !options.rules.includes(rule.id)) continue;
    try {
      const info = await rule.apply(ast as unknown as t.File);
      if (info.applied) {
        appliedRules.push(...(info.rulesApplied || []));
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('Rule error', rule.id, (err as Error).message);
    }
  }

  const out = generate(ast, { /* options */ }).code;
  const formatted = await prettier.format(out, { parser: 'babel' as any });
  return { code: formatted, appliedRules: Array.from(new Set(appliedRules)) };
}
