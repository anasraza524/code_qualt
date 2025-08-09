# Code Quality MVP

This MVP parses React (JSX/TSX) or HTML strings, applies a set of automated rules (semantic HTML, accessibility, basic SEO & performance tweaks), and returns the fixed code.  
It includes both a CLI (`cqm`) and a small Express API (`/api/transform`).

## What's included
- CLI to transform a file or inline code
- Express API endpoint to POST code and receive transformed code
- Modular rule system (`src/rules/*`) — add/remove rules easily
- Prettier formatting on output

## How to run

1. Install dependencies
```bash
npm install
