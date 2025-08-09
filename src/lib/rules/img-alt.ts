import traverse from '@babel/traverse';
import * as t from '@babel/types';
import { Rule } from './index';

const imgAlt: Rule = {
  id: 'img-alt',
  description: 'Adds alt="" attribute to <img> tags without alt.',
  apply(ast) {
    let applied = false;
    traverse(ast, {
      JSXOpeningElement(path) {
        const name = (path.node.name as any)?.name;
        if (name !== 'img') return;
        const hasAlt = path.node.attributes.some(
          (attr: any) => t.isJSXAttribute(attr) && (attr.name as any)?.name === 'alt'
        );
        if (!hasAlt) {
          const attr = t.jsxAttribute(t.jsxIdentifier('alt'), t.stringLiteral(''));
          path.node.attributes.push(attr);
          applied = true;
        }
      }
    });
    return { applied, rulesApplied: applied ? ['img-alt'] : [] };
  }
};

export default imgAlt;
