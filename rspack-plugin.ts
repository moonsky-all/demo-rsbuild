import type { Compiler, RspackPluginInstance } from '@rspack/core';
import { experiments } from '@rspack/core';
import type { RsbuildPluginAPI } from '@rsbuild/core';
import { resolve } from 'node:path'
import { loader_path } from './rspack-loader';

export class MyRspackPlugin implements RspackPluginInstance {
  apply = (compiler: Compiler) => {
    const baseResolver = new experiments.resolver.ResolverFactory();
    const textsAllEntryPath = baseResolver.sync(compiler.context, './src/app-entry.ts').path!;
    const virtualFilePath = resolve(compiler.context, `./src/texts-${Date.now()}.ts`);
    const virtualModulePlugin = new experiments.VirtualModulesPlugin({
      [virtualFilePath]: 'export default []',
    });
    console.log('Virtual path: ', virtualFilePath)

    virtualModulePlugin.apply(compiler);

    let index: number = 0;
    compiler.hooks.thisCompilation.tap('MyTestVirtualModulePlugin', () => {
      const content = 'export default ' + JSON.stringify(['123','123', Math.random()]);
      console.log(`[${index++}] This compilation: `, content);
      virtualModulePlugin.writeModule(
        virtualFilePath, content,
      );

      // setInterval(() => {
      //   const content = 'export default ' + JSON.stringify(['123','123', Math.random()]);
      //   console.log(`[${index++}] This compilation: `, content);
      //   virtualModulePlugin.writeModule(
      //     virtualFilePath, content,
      //   );
      // }, 3000)
    });

    compiler.hooks.environment.tap('AddVirtualModuleLoader', () => {
      compiler.options.plugins.push(virtualModulePlugin);
      compiler.options.module.rules.push({
        options: {
          content: `import TEXTS from '${virtualFilePath}'`,
          virtualFilePath,
        },
        test: [
          textsAllEntryPath,
          virtualFilePath,
        ],
        loader: loader_path,
      });
    })
  }
}

export function pluginVirtualModuleForRsbuild() {
  return {
    name: 'rsbuild-plugin:resolve-texts',
    setup(api: RsbuildPluginAPI) {
      api.modifyRspackConfig((_config, utils) => {
        utils.appendPlugins(new MyRspackPlugin());
      });
    },
  };
}
