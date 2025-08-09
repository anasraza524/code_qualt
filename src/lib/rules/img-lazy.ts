import traverse from '@babel/traverse';
import * as t from '@babel/types';
import { Rule } from './index';

const imgLazy: Rule = {
  id: 'img-lazy',
  description: 'Adds loading="lazy" to <img> elements when missing.',
  apply(ast) {
    let applied = false;
    traverse(ast, {
      JSXOpeningElement(path) {
        const name = (path.node.name as any)?.name;
        if (name !== 'img') return;
        const hasLoading = path.node.attributes.some(
          (attr: any) => t.isJSXAttribute(attr) && (attr.name as any)?.name === 'loading'
        );
        if (!hasLoading) {
          const attr = t.jsxAttribute(t.jsxIdentifier('loading'), t.stringLiteral('lazy'));
          path.node.attributes.push(attr);
          applied = true;
        }
      }
    });
    return { applied, rulesApplied: applied ? ['img-lazy'] : [] };
  }
};

export default imgLazy;
