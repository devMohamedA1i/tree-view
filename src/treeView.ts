export interface TreeNodeInput {
  id: string;
  label: string;
  parentId?: string | null;
}

export interface FlatNode extends TreeNodeInput {
  depth: number;
  hasChildren: boolean;
}

export type TreeKey = 'ArrowDown' | 'ArrowUp' | 'ArrowRight' | 'ArrowLeft' | 'Home' | 'End';

export class TreeViewController {
  private nodes = new Map<string, TreeNodeInput>();
  private children = new Map<string, string[]>();
  expanded = new Set<string>();
  selectedId: string | null = null;
  focusedId: string | null = null;

  constructor(items: TreeNodeInput[]) {
    for (const item of items) this.nodes.set(item.id, { ...item });
    for (const item of items) {
      const parent = item.parentId ?? '';
      this.children.set(parent, [...(this.children.get(parent) ?? []), item.id]);
    }
    const first = this.visible()[0];
    this.focusedId = first?.id ?? null;
  }

  private depthOf(id: string): number {
    let depth = 0;
    let current = this.nodes.get(id);
    while (current?.parentId) {
      depth += 1;
      current = this.nodes.get(current.parentId);
    }
    return depth;
  }

  visible(): FlatNode[] {
    const out: FlatNode[] = [];
    const walk = (parentId: string, depth: number): void => {
      for (const id of this.children.get(parentId) ?? []) {
        const node = this.nodes.get(id)!;
        out.push({ ...node, depth, hasChildren: (this.children.get(id) ?? []).length > 0 });
        if (this.expanded.has(id)) walk(id, depth + 1);
      }
    };
    walk('', 0);
    return out;
  }

  toggle(id: string): boolean {
    if (!this.nodes.has(id)) return false;
    if (this.expanded.has(id)) this.expanded.delete(id);
    else this.expanded.add(id);
    return true;
  }

  expand(id: string): void {
    this.expanded.add(id);
  }

  collapse(id: string): void {
    this.expanded.delete(id);
  }

  select(id: string): void {
    if (this.nodes.has(id)) {
      this.selectedId = id;
      this.focusedId = id;
    }
  }

  handleKey(key: TreeKey): string | null {
    const rows = this.visible();
    if (!rows.length) return null;
    const index = rows.findIndex((r) => r.id === this.focusedId);
    const current = rows[Math.max(0, index)];
    switch (key) {
      case 'ArrowDown':
        this.focusedId = rows[Math.min(rows.length - 1, index + 1)]!.id;
        break;
      case 'ArrowUp':
        this.focusedId = rows[Math.max(0, index - 1)]!.id;
        break;
      case 'Home':
        this.focusedId = rows[0]!.id;
        break;
      case 'End':
        this.focusedId = rows[rows.length - 1]!.id;
        break;
      case 'ArrowRight':
        if (current?.hasChildren) {
          if (!this.expanded.has(current.id)) this.expand(current.id);
          else {
            const next = rows[index + 1];
            if (next) this.focusedId = next.id;
          }
        }
        break;
      case 'ArrowLeft':
        if (current?.hasChildren && this.expanded.has(current.id)) {
          this.collapse(current.id);
        } else if (current?.parentId) {
          this.focusedId = current.parentId;
        }
        break;
    }
    return this.focusedId;
  }

  depth(id: string): number {
    return this.depthOf(id);
  }
}
