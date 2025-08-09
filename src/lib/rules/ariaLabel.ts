import traverse from '@babel/traverse';
import * as t from '@babel/types';

export const ariaLabelRule = {
  id: 'aria-label',
  description: 'Add aria-label to interactive elements missing one',

  async apply(ast: t.File) {
    const applied: string[] = [];

    traverse(ast, {
      JSXOpeningElement(path) {
        if (!t.isJSXIdentifier(path.node.name)) return;
        const tag = path.node.name.name;

        const interactiveTags = ['button', 'a', 'input'];
        if (!interactiveTags.includes(tag)) return;

        const hasAria = path.node.attributes.some(
          attr => t.isJSXAttribute(attr) && t.isJSXIdentifier(attr.name, { name: 'aria-label' })
        );

        if (!hasAria) {
          path.node.attributes.push(
            t.jsxAttribute(t.jsxIdentifier('aria-label'), t.stringLiteral(`Describe ${tag}`))
          );
          applied.push(`aria-label for <${tag}>`);
        }
      }
    });

    return { applied: applied.length > 0, rulesApplied: applied };
  }
};
