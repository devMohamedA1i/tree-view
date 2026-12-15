# ui-tree-view

Flat-list virtualizable tree-view controller with expand/collapse, ARIA-style arrow-key navigation, and selection state. Written in TypeScript for design systems, layouts, charts, and UI interaction, it is framework-agnostic and can be exercised entirely offline in tests.

## Problem

Tree views need predictable keyboard semantics: Right expands or descends, Left collapses or jumps to parent. This controller implements the WAI-ARIA tree pattern over a flat item list.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { TreeViewController } from 'ui-tree-view';

const tree = new TreeViewController(items);
tree.handleKey('ArrowDown');
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Items arrive as `{id, label, parentId}` and flatten to visible rows given the expanded set — virtualization-friendly since renderers only map visible rows. Focus and selection are tracked separately, mirroring ARIA.

## Usage

```ts
import { TreeViewController } from 'ui-tree-view';

const tree = new TreeViewController(items);
tree.select('a-1');
```

## License

Apache-2.0. See [LICENSE](LICENSE).
