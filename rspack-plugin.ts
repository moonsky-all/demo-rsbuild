import type { Compiler, RspackPluginInstance } from '@rspack/core';
import { experiments } from '@rspack/core';
import type { RsbuildPluginAPI } from '@rsbuild/core';
import { resolve } from 'node:path'
import { loader_path } from './rspack-loader';

export class MyRspackPlugin implements RspackPluginInstance {
  apply = (compiler: Compiler) => {
    const baseResolver = new experiments.resolver.ResolverFactory();
    const textsAllEntryPath = baseResolver.sync(compiler.context, './src/app-entry.ts').path!;
    const textsJsonPath = resolve(compiler.context, `./node_modules/texts-${Date.now()}.ts`);
    const virtualModulePlugin = new experiments.VirtualModulesPlugin({
      [textsJsonPath]: 'export default []',
    });

    virtualModulePlugin.apply(compiler);

    compiler.hooks.thisCompilation.tap('MyTestVirtualModulePlugin', () => {
      setTimeout(() => {
        virtualModulePlugin.writeModule(
          textsJsonPath, 'export default ' + JSON.stringify(['123','123',]),
        );
      }, 2000);
    });

    compiler.hooks.environment.tap('AddVirtualModuleLoader', () => {
      compiler.options.plugins.push(virtualModulePlugin);
      compiler.options.module.rules.push({
        options: {
          content: `import TEXTS from '${textsJsonPath}'`,
        },
        test: [
          textsAllEntryPath,
          textsJsonPath, // 实际上这个虚拟文件永远都不会进这个 loader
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
