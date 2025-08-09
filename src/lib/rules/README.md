Rules directory - each rule exports:
- id: string
- description: string
- apply(ast): RuleResult

RuleResult:
{
  applied: boolean,
  rulesApplied?: string[]
}
