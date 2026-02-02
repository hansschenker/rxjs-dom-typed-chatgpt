import { Observable, Subscription } from "rxjs";

export function keyedList<T, K>(
  container: Node,
  items$: Observable<readonly T[]>,
  key: (item: T) => K,
  render: (item: T) => { node: Node; teardown: { unsubscribe(): void } }
) {
  const live = new Map<K, any>();

  const sub = items$.subscribe(items => {
    const next = new Set<K>();

    for (const item of items) {
      const k = key(item);
      next.add(k);
      if (!live.has(k)) live.set(k, render(item));
    }

    for (const [k, v] of [...live.entries()]) {
      if (!next.has(k)) {
        if (v.node.parentNode === container) container.removeChild(v.node);
        v.teardown.unsubscribe();
        live.delete(k);
      }
    }

    let cursor = container.firstChild;
    for (const item of items) {
      const k = key(item);
      const v = live.get(k)!;
      if (v.node !== cursor) container.insertBefore(v.node, cursor);
      cursor = v.node.nextSibling;
    }
  });

  return new Subscription(() => {
    sub.unsubscribe();
    for (const v of live.values()) v.teardown.unsubscribe();
    live.clear();
  });
}
