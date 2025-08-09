import traverse from '@babel/traverse';
import * as t from '@babel/types';
import { Rule } from './index';

const semanticDivs: Rule = {
  id: 'semantic-divs',
  description:
    'Conservative heuristics: div.hero -> section.hero, div[role="navigation"] -> nav.',
  apply(ast) {
    let applied = false;
    traverse(ast, {
      JSXOpeningElement(path) {
        if ((path.node.name as any)?.name !== 'div') return;

        const classAttr = path.node.attributes.find(
          (a: any) => t.isJSXAttribute(a) && ((a.name as any)?.name === 'className' || (a.name as any)?.name === 'class')
        );
        const roleAttr = path.node.attributes.find(
          (a: any) => t.isJSXAttribute(a) && (a.name as any)?.name === 'role'
        );

        if (
          classAttr &&
          classAttr.value &&
          ((classAttr.value as any).type === 'StringLiteral' || (classAttr.value as any).type === 'Literal') &&
          (classAttr.value as any).value &&
          String((classAttr.value as any).value).includes('hero')
        ) {
          // rename to section
          (path.node.name as any).name = 'section';
          applied = true;
        } else if (
          roleAttr &&
          roleAttr.value &&
          (roleAttr.value as any).type === 'StringLiteral' &&
          (roleAttr.value as any).value === 'navigation'
        ) {
          (path.node.name as any).name = 'nav';
          applied = true;
        }
      }
    });
    return { applied, rulesApplied: applied ? ['semantic-divs'] : [] };
  }
};

export default semanticDivs;
