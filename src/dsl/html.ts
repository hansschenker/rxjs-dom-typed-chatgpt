import type { Template } from "./directives";

export function html<M>(
  strings: TemplateStringsArray,
  ...holes: any[]
): Template<M> {
  return {
    __brand: "rxjs-dom-typed.template",
    strings: [...strings],
    holes
  };
}
