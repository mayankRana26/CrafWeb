import { watch } from 'node:fs'
import { spawn, execFileSync } from 'node:child_process'
let server, timer
function start() {
  try {
    execFileSync(process.execPath, ['scripts/build.js'], { stdio: 'inherit' })
  } catch {
    return
  }
  if (server && server.exitCode === null) server.kill()
  server = spawn(process.execPath, ['backend/server.js'], { stdio: 'inherit' })
}
start()
for (const dir of ['frontend', 'backend', 'shared'])
  watch(dir, { recursive: true }, () => {
    clearTimeout(timer)
    timer = setTimeout(start, 300)
  })
process.on('exit', () => server?.kill())
