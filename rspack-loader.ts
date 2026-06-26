import type { LoaderContext } from "@rspack/core";

export const loader_path: string = typeof __filename === 'undefined' ? import.meta.filename : __filename;

export default function(
  this: LoaderContext<{content: string}>,
  source: string,
) {
  console.log('this.path: ', this.loaderIndex, this.resourcePath);
  const content = `${this.getOptions().content};\n${source}`;
  console.log(content);
  return content;
}