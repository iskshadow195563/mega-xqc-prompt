import test from 'node:test'
import assert from 'node:assert/strict'
import {
  checkPreservation,
  detectConstraints,
  extractProtectedTokens,
  selectMemesForLlm,
  suppressConflictingMemes,
} from '../src/constraints.ts'

test('detects explicit Chinese and English constraints without flagging "ignoring cost"', () => {
  const cn = detectConstraints('修復登入，不要使用子代理，只讀分析，不要提交，不要聯網，預算最多 2000 tokens，不要改現有 API')
  assert.deepEqual(cn, ['no-subagents', 'read-only', 'no-commit', 'no-network', 'budget-cap', 'keep-api'])

  const en = detectConstraints('Fix login. Do not use subagents. Read-only. No commit. Stay offline. Budget cap: $2. Keep the existing public API.')
  assert.deepEqual(en, ['no-subagents', 'read-only', 'no-commit', 'no-network', 'budget-cap', 'keep-api'])

  const unconstrained = detectConstraints('Go all out, cost is no object. Do not change the existing API. Timeout 500ms in src/host.ts.')
  assert.deepEqual(unconstrained, ['keep-api'])
})

test('suppresses conflicting memes and reports only explicit user choices', () => {
  const constraints = detectConstraints('Do not use subagents; budget cap 2000 tokens')
  assert.deepEqual(constraints, ['no-subagents', 'budget-cap'])
  const split = suppressConflictingMemes(
    ['swarm', 'zerg', 'hivemind', 'evaporate', 'rage', 'no_slop'],
    constraints,
  )
  assert.deepEqual(split.allowed, ['rage', 'no_slop'])
  assert.deepEqual(split.suppressed, ['swarm', 'zerg', 'hivemind', 'evaporate'])

  const explicit = selectMemesForLlm('hivemind', ['swarm', 'evaporate', 'rage', 'rage'], constraints)
  assert.deepEqual(explicit.memes, ['rage'])
  assert.deepEqual(explicit.suppressed, ['swarm', 'evaporate'])
  assert.deepEqual(explicit.warnings, [{ code: 'conflict-meme-suppressed', memes: ['swarm', 'evaporate'] }])

  const automatic = selectMemesForLlm('hivemind', undefined, constraints)
  assert.ok(automatic.memes.length > 0)
  assert.ok(!automatic.memes.some((id) => ['swarm', 'zerg', 'hivemind', 'evaporate'].includes(id)))
  assert.deepEqual(automatic.warnings, [])
})

test('extracts protected code, URLs, paths, and numeric literals', () => {
  const source = 'Fix `res.writeHead(200)` in src/host.ts and C:\\repo\\app.ts; see ./scripts/build.mjs and https://example.com/a/b?x=1; latency 250ms, 12.5%, v2 uses 4096 tokens.'
  const tokens = extractProtectedTokens(source)
  for (const expected of [
    '`res.writeHead(200)`',
    'src/host.ts',
    'C:\\repo\\app.ts',
    './scripts/build.mjs',
    'https://example.com/a/b?x=1',
    '250ms',
    '12.5%',
    '4096',
  ]) {
    assert.ok(tokens.includes(expected), `expected protected token ${expected}, got ${JSON.stringify(tokens)}`)
  }
})

test('warns when an AI rewrite drops protected literals', () => {
  const source = 'Update `renderRows()` in app/page.tsx; keep timeout at 500ms and https://example.com/docs.'
  assert.deepEqual(checkPreservation(source, source), [])
  const warnings = checkPreservation(source, 'Rewrite app/page.tsx with energy.')
  assert.equal(warnings.length, 1)
  assert.equal(warnings[0]!.code, 'protected-token-missing')
  assert.ok(warnings[0]!.tokens?.includes('`renderRows()`'))
  assert.ok(warnings[0]!.tokens?.includes('500ms'))
  assert.ok(warnings[0]!.tokens?.includes('https://example.com/docs'))
})
