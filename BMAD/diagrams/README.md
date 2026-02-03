# Architecture Diagrams

This folder contains Mermaid diagram files (`.mmd`) for the Radha Krishna Temple platform.

## Diagrams

| File               | Description                                                   |
| ------------------ | ------------------------------------------------------------- |
| `architecture.mmd` | High-level system architecture showing the split-stack design |
| `payment-flow.mmd` | Stripe payment sequence diagram                               |

## Viewing Diagrams

### Option 1: GitHub Preview

GitHub automatically renders Mermaid diagrams in markdown files. The diagrams in our documentation files (`03_Architecture.md`, `06_Workflows_Examples.md`) render directly on GitHub.

### Option 2: Mermaid Live Editor

1. Go to [mermaid.live](https://mermaid.live/)
2. Copy the contents of any `.mmd` file
3. Paste into the editor to see the rendered diagram

### Option 3: VS Code Extension

Install the "Mermaid Preview" extension in VS Code to preview `.mmd` files directly.

### Option 4: Export to PNG/SVG

Use the Mermaid CLI or mermaid.live to export diagrams:

```bash
# Using Mermaid CLI (requires Node.js)
npm install -g @mermaid-js/mermaid-cli
mmdc -i architecture.mmd -o architecture.png
```

## Diagram Sources

These diagrams are also embedded inline in:

- `../03_Architecture.md` - Full architecture documentation
- `../06_Workflows_Examples.md` - Payment and registration flows
