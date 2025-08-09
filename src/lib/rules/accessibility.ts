import * as t from '@babel/types';
import { NodePath } from '@babel/traverse';

export function addAriaLabels(path: NodePath<t.JSXOpeningElement>, report: string[]) {
  const tag = (path.node.name as t.JSXIdentifier).name;

  // Only check interactive elements
  if (['button', 'a', 'input'].includes(tag)) {
    const hasAria = path.node.attributes.some(attr =>
      t.isJSXAttribute(attr) &&
      t.isJSXIdentifier(attr.name, { name: 'aria-label' })
    );

    if (!hasAria) {
      path.node.attributes.push(
        t.jsxAttribute(t.jsxIdentifier('aria-label'), t.stringLiteral(`Describe ${tag}`))
      );
      report.push(`Added aria-label to <${tag}>`);
    }
  }

  // Image alt check
  if (tag === 'img') {
    const hasAlt = path.node.attributes.some(attr =>
      t.isJSXAttribute(attr) &&
      t.isJSXIdentifier(attr.name, { name: 'alt' })
    );

    if (!hasAlt) {
      path.node.attributes.push(
        t.jsxAttribute(t.jsxIdentifier('alt'), t.stringLiteral(''))
      );
      report.push(`Added empty alt to <img>`);
    }
  }
}
