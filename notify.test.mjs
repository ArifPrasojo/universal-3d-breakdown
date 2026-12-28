import assert from 'node:assert/strict'
import { notify } from './notify.mjs'

for (const scope of ['project', 'global']) {
  let dialog, toast, updates = 0
  const api = {
    lifecycle: new AbortController(), kv: new Map(),
    ui: {
      DialogSelect: props => props,
      dialog: { replace: render => { dialog = render() }, clear: () => { dialog = undefined } },
      toast: event => { toast = event },
    },
  }
  const check = row => notify(api, scope, 'example', async (action, target) => {
    assert.equal(target, scope)
    if (action === 'check') return row
    assert.equal(action, 'update')
    updates++
    return { status: 'updated' }
  })
  const next = { status: 'outdated', latestHash: 'a' }
  await check({ status: 'up_to_date' })
  assert.equal(dialog, undefined)
  await check({ ...next, modified: true })
  assert.equal(dialog, undefined)
  assert.equal(toast.variant, 'warning')
  await check(next)
  await dialog.onSelect({ value: 'later' })
  await check(next)
  await dialog.onSelect({ value: 'skip' })
  await check(next)
  assert.equal(dialog, undefined)
  await check({ ...next, latestHash: 'b' })
  assert.equal(updates, 0)
  await dialog.onSelect({ value: 'update' })
  assert.equal(updates, 1)
  assert.equal(toast.variant, 'success')
}
