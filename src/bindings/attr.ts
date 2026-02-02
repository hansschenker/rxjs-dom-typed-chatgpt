import { Observable } from "rxjs";

export function attr(
  el: Element,
  name: string,
  value$: Observable<string | number | boolean | null | undefined>
) {
  const sub = value$.subscribe(v => {
    if (v == null || v === false) el.removeAttribute(name);
    else el.setAttribute(name, v === true ? "" : String(v));
  });
  return sub;
}
