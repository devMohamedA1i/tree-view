import { describe, expect, it } from 'vitest';
import { TreeViewController } from '../src/treeView';

const ITEMS = [
  { id: 'root-a', label: 'A' },
  { id: 'a-1', label: 'A1', parentId: 'root-a' },
  { id: 'a-1-x', label: 'A1X', parentId: 'a-1' },
  { id: 'root-b', label: 'B' },
];

describe('tree view controller', () => {
  it('renders only expanded branches', () => {
    const tree = new TreeViewController(ITEMS);
    expect(tree.visible().map((n) => n.id)).toEqual(['root-a', 'root-b']);
    tree.expand('root-a');
    expect(tree.visible().map((n) => n.id)).toEqual(['root-a', 'a-1', 'root-b']);
    expect(tree.visible()[1]!.depth).toBe(1);
  });

  it('navigates with arrow keys tree-style', () => {
    const tree = new TreeViewController(ITEMS);
    expect(tree.focusedId).toBe('root-a');
    tree.handleKey('ArrowRight');
    expect(tree.focusedId).toBe('root-a');
    tree.handleKey('ArrowDown');
    expect(tree.focusedId).toBe('a-1');
    tree.handleKey('ArrowLeft');
    expect(tree.focusedId).toBe('root-a');
    tree.handleKey('ArrowLeft');
    expect(tree.visible().map((n) => n.id)).toEqual(['root-a', 'root-b']);
    tree.handleKey('End');
    expect(tree.focusedId).toBe('root-b');
  });
});
