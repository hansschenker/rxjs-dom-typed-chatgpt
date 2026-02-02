import type { Observable } from "rxjs";

export type RegionPolicy = "destroy" | "cache";

export type WhenDirective<M> = {
  kind: "when";
  visible: (m: M) => Observable<boolean>;
  render: (m: M) => any;
  policy?: RegionPolicy;
};

export type EachDirective<M, T, K> = {
  kind: "each";
  items: (m: M) => Observable<readonly T[]>;
  key: (item: T) => K;
  render: (item: T) => any;
};

export type Hole<M> =
  | { kind: "text"; expr: (m: M) => any }
  | WhenDirective<M>
  | EachDirective<M, any, any>;

export type Template<M> = {
  __brand: "rxjs-dom-typed.template";
  strings: readonly string[];
  holes: readonly Hole<M>[];
};

export function when<M>(
  visible: (m: M) => Observable<boolean>,
  render: (m: M) => any,
  opts?: { policy?: RegionPolicy }
): WhenDirective<M> {
  return { kind: "when", visible, render, policy: opts?.policy };
}

export function each<M, T, K>(
  items: (m: M) => Observable<readonly T[]>,
  opts: { key: (item: T) => K; render: (item: T) => any }
): EachDirective<M, T, K> {
  return { kind: "each", items, key: opts.key, render: opts.render };
}
