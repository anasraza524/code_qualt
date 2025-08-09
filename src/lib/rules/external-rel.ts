import traverse from '@babel/traverse';
import * as t from '@babel/types';
import { Rule } from './index';

function isExternal(href: string) {
  if (!href) return false;
  return !href.startsWith('/') && !href.startsWith('#') && /^https?:\/\//.test(href);
}

const externalRel: Rule = {
  id: 'external-rel',
  description: 'Adds rel="noopener noreferrer" to external <a> links.',
  apply(ast) {
    let applied = false;
    traverse(ast, {
      JSXOpeningElement(path) {
        const name = (path.node.name as any)?.name;
        if (name !== 'a') return;
        const hrefAttr = path.node.attributes.find(
          (attr: any) => t.isJSXAttribute(attr) && (attr.name as any)?.name === 'href'
        );
        if (!hrefAttr) return;
        // Determine string literal href
        const hrefVal =
          hrefAttr.value && (hrefAttr.value as any).type === 'StringLiteral'
            ? (hrefAttr.value as any).value
            : hrefAttr.value && (hrefAttr.value as any).expression && (hrefAttr.value as any).expression.value
            ? (hrefAttr.value as any).expression.value
            : null;
        if (!isExternal(hrefVal)) return;
        const relExists = path.node.attributes.some(
          (attr: any) => t.isJSXAttribute(attr) && (attr.name as any)?.name === 'rel'
        );
        if (!relExists) {
          const attr = t.jsxAttribute(
            t.jsxIdentifier('rel'),
            t.stringLiteral('noopener noreferrer')
          );
          path.node.attributes.push(attr);
          applied = true;
        }
      }
    });
    return { applied, rulesApplied: applied ? ['external-rel'] : [] };
  }
};

export default externalRel;
