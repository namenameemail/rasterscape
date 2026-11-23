import {spawn, type ChildProcess} from 'node:child_process'
import {createRequire} from 'node:module'
import type {Plugin} from 'vite'

const require = createRequire(import.meta.url)

export function typecheckWatchPlugin(): Plugin {
    return {
        name: 'typecheck-watch',
        apply: 'serve',
        configureServer(server) {
            if (process.env.VITEST) return
            const tsc = require.resolve('typescript/lib/tsc.js')
            const child: ChildProcess = spawn(process.execPath, [
                tsc,
                '-b',
                '--watch',
                '--preserveWatchOutput',
                '--pretty',
                'false',
            ], {stdio: ['ignore', 'pipe', 'pipe']})
            child.stdout?.on('data', (chunk) => {
                process.stdout.write(chunk)
            })
            child.stderr?.on('data', (chunk) => {
                process.stderr.write(chunk)
            })
            const stop = () => {
                if (child.exitCode != null || child.signalCode != null) return
                child.kill()
            }
            process.on('exit', stop)
            server.httpServer?.on('close', stop)
        },
    }
}
