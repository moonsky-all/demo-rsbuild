import type { LoaderContext } from "@rspack/core";

export const loader_path: string = typeof __filename === 'undefined' ? import.meta.filename : __filename;

export default function(
  this: LoaderContext<{content: string, virtualFilePath: string}>,
  source: string,
) {
  const options = this.getOptions();
  if (this.resourcePath === options.virtualFilePath) {
    console.log('Updated virtual content: ', source)
    return source;
  }
  else {
    console.log('this.path: ', this.loaderIndex, this.resourcePath);
    const content = `${options.content};\n${source}`;
    console.log(content);
    return content;
  }
}