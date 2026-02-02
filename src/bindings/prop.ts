import { Observable } from "rxjs";

export function prop<E extends object, K extends keyof E>(
  el: E,
  key: K,
  value$: Observable<E[K]>
) {
  const sub = value$.subscribe(v => {
    (el as any)[key] = v;
  });
  return sub;
}
