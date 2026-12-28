import { execFile } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'

const name = 'universal-3d-breakdown'
const source = `ArifPrasojo/${name}`
const run = promisify(execFile)

async function skills(action, scope, cwd) {
  const cli = createRequire(import.meta.url).resolve('skills/bin/cli.mjs')
  const args = [cli, action, name, scope === 'project' ? '-p' : '-g', '--source', source, '--json']
  if (action === 'update') args.push('-y')
  const { stdout } = await run('node', args, {
    cwd, windowsHide: true, timeout: 60000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  }).catch(error => {
    // Skills CLI returns 1 for available updates as well as errors.
    if (action === 'check' && error.code === 1 && error.stdout) return error
    throw error
  })
  return JSON.parse(stdout).find(row => row.name === name && row.scope === scope && row.source === source)
}

async function tracked(file) {
  try {
    const entry = JSON.parse(await readFile(file, 'utf8')).skills?.[name]
    return entry?.source === source && entry.sourceType === 'github'
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    return false
  }
}

export async function notify({ ui, kv, lifecycle }, scope, cwd, command = skills) {
  const key = `${name}:skip:${scope === 'global' ? scope : cwd}`
  const row = await command('check', scope, cwd)
  if (lifecycle.signal.aborted || row?.status === 'up_to_date') return
  if (row?.modified || row?.status === 'modified') {
    ui.toast({ variant: 'warning', message: `${name}: periksa perubahan lokal sebelum memperbarui.` })
    return
  }
  if (row?.status !== 'outdated') throw new Error('Check failed')
  const version = row.latestHash || row.compareUrl
  if (version && kv.get(key) === version) return
  if (ui.dialog.open) {
    ui.toast({ message: `Pembaruan tersedia: npx skills update ${name} ${scope === 'global' ? '-g' : '-p'}` })
    return
  }
  ui.dialog.replace(() => ui.DialogSelect({
    title: `Pembaruan Universal 3D Breakdown (${scope})`,
    skipFilter: true,
    options: [
      { title: 'Ingatkan saat membuka OpenCode lagi', value: 'later' },
      { title: 'Perbarui sekarang', value: 'update' },
      ...(version ? [{ title: 'Lewati versi ini', value: 'skip' }] : []),
    ],
    async onSelect({ value }) {
      ui.dialog.clear()
      if (value === 'skip') kv.set(key, version)
      if (value !== 'update') return
      try {
        const result = await command('update', scope, cwd)
        if (!['updated', 'up_to_date'].includes(result?.status)) throw new Error('Update failed')
        ui.toast({ variant: 'success', message: `${name} sudah terbaru. Buka ulang OpenCode.` })
      } catch {
        ui.toast({ variant: 'error', message: `Pembaruan gagal. Jalankan npx skills check ${name} ${scope === 'global' ? '-g' : '-p'}.` })
      }
    },
  }))
}

export default {
  id: 'universal-3d-breakdown-notify',
  async tui(api) {
    const start = async () => {
      if (api.lifecycle.signal.aborted) return
      if (!api.state.ready || !api.kv.ready) return setTimeout(start, 500)
      try {
        const { directory, worktree } = api.state.path
        for (const dir of new Set([directory, worktree].filter(Boolean))) {
          if (await tracked(join(dir, 'skills-lock.json'))) return await notify(api, 'project', dir)
        }
        const state = process.env.XDG_STATE_HOME
        const root = state ? join(state, 'skills') : join(homedir(), '.agents')
        if (await tracked(join(root, '.skill-lock.json'))) await notify(api, 'global', homedir())
      } catch {
        if (!api.lifecycle.signal.aborted) api.ui.toast({ variant: 'warning', message: `${name}: pemeriksaan gagal. Cek instalasi Skills CLI dan koneksi.` })
      }
    }
    void start()
  },
}
