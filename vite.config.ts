/// <reference types="vitest/config" />
import { defineConfig, loadEnv, searchForWorkspaceRoot, type Alias } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';
import rawPlugin from 'vite-raw-plugin'
import { visualizer } from 'rollup-plugin-visualizer'
import { profilingSavePlugin } from 'vite-dev-profiler/vite'
import { typecheckWatchPlugin } from './scripts/viteTypecheckPlugin'

const localBbuutoonnss = (dir: string): Alias[] => [
  { find: /^bbuutoonnss$/, replacement: path.join(dir, 'src/index.tsx') },
  { find: /^bbuutoonnss\/style\.css$/, replacement: path.join(dir, 'src/export.css') },
]

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const bbuutoonnssSrc = command === 'serve' ? loadEnv(mode, __dirname, '').BBUUTOONNSS_SRC : undefined
  const bbuutoonnssDir = bbuutoonnssSrc && path.resolve(__dirname, bbuutoonnssSrc)

  return {
    base: './',
    plugins: [
      react(),
      rawPlugin({
        fileRegex: /\.glsl$/
      }),
      profilingSavePlugin(),
      typecheckWatchPlugin(),
      ...(process.env.ANALYZE === '1' ? [
        visualizer({filename: 'dist/stats.html', gzipSize: true, brotliSize: true}),
        visualizer({filename: 'dist/stats.json', template: 'raw-data', gzipSize: true}),
      ] : []),
    ],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: [
        { find: 'store', replacement: path.resolve(__dirname, './src/store') },
        { find: 'components', replacement: path.resolve(__dirname, './src/components') },
        { find: 'utils', replacement: path.resolve(__dirname, './src/utils') },
        ...(bbuutoonnssDir ? localBbuutoonnss(bbuutoonnssDir) : []),
      ],
    },
    server: {
      fs: {
        allow: [
          searchForWorkspaceRoot(__dirname),
          path.resolve(__dirname, '../vite-dev-profiler'),
          ...(bbuutoonnssDir ? [bbuutoonnssDir] : []),
        ],
      },
    },
    define: {global: 'globalThis'},
    test: {
      environment: 'happy-dom',
      setupFiles: ['./src/storage/test/setup.ts'],
      include: ['src/**/*.test.ts'],
    },
  }
})
