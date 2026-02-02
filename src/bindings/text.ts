import { Observable } from "rxjs";

export function text(
  node: Text,
  value$: Observable<string | number | boolean | null | undefined>
) {
  const sub = value$.subscribe(v => {
    node.data = v == null ? "" : String(v);
  });
  return sub;
}
