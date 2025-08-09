import imgAlt from './img-alt';
import imgLazy from './img-lazy';
import externalRel from './external-rel';
import semanticDivs from './semantic-divs';

export const ruleList = [imgAlt, imgLazy, externalRel, semanticDivs];

export type RuleResult = { applied: boolean; rulesApplied?: string[] };
export type Rule = {
  id: string;
  description: string;
  apply: (ast: any) => Promise<RuleResult> | RuleResult;
};
