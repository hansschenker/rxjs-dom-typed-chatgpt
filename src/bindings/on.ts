import { Observable } from "rxjs";

export function on<K extends keyof HTMLElementEventMap>(
  el: HTMLElement,
  type: K
): Observable<HTMLElementEventMap[K]> {
  return new Observable(sub => {
    const h = (e: Event) => sub.next(e as HTMLElementEventMap[K]);
    el.addEventListener(type, h);
    return () => el.removeEventListener(type, h);
  });
}
