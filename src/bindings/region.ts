import { Observable, Subscription } from "rxjs";

export type RegionPolicy = "destroy" | "cache";

export function region(
  target: Node,
  visible$: Observable<boolean>,
  factory: () => { node: Node; teardown: { unsubscribe(): void } },
  policy: RegionPolicy = "destroy"
) {
  let mounted = false;
  let cached: any = null;

  const mount = () => {
    if (mounted) return;
    if (!cached) cached = factory();
    target.appendChild(cached.node);
    mounted = true;
  };

  const unmount = () => {
    if (!mounted) return;
    target.removeChild(cached.node);
    mounted = false;
    if (policy === "destroy") {
      cached.teardown.unsubscribe();
      cached = null;
    }
  };

  const sub = visible$.subscribe(v => (v ? mount() : unmount()));
  return new Subscription(() => {
    sub.unsubscribe();
    if (cached) cached.teardown.unsubscribe();
  });
}
